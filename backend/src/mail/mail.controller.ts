import { Context } from 'hono'
import { getAuth, CustomError, getAuthUrl, saveToken, sendMail } from './gmail'
import { google } from 'googleapis'
import { saveWebhookUrl, getWebhookUrl, saveLastKnownHistoryId, loadLastKnownHistoryId, getMailFilters, getDefaultTemplateId } from './mail.storage'
import {
  GmailWebhookDataSchema,
  CustomWebhookPayloadSchema
} from './mail.model'
import { TemplateStorage } from '../extraction/templates.storage'
import { procesarTexto } from '../extraction/extraccion'

/**
 * Busca recursivamente el cuerpo de un mensaje (texto plano o HTML) en el payload de un correo.
 * También maneja cuerpos muy grandes que vienen como adjuntos.
 */
async function getMessageBody(gmail: any, userId: string, messageId: string, payload: any): Promise<string | null> {
  if (!payload) return null

  const mimeType = payload.mimeType
  const body = payload.body

  // Función auxiliar para decodificar Base64
  const decode = (data: string) => Buffer.from(data, 'base64').toString('utf-8')

  // Caso 1: El cuerpo está directamente en esta parte (texto plano o HTML)
  if ((mimeType === 'text/plain' || mimeType === 'text/html') && body.data) {
    return decode(body.data)
  }

  // Caso 2: El cuerpo es muy grande y viene como un "adjunto"
  if ((mimeType === 'text/plain' || mimeType === 'text/html') && body.attachmentId) {
    console.log(`⚠️ El cuerpo es grande. Descargando con ID: ${body.attachmentId}`)
    const attachment = await gmail.users.messages.attachments.get({
      userId: userId,
      messageId: messageId,
      id: body.attachmentId,
    })
    return decode(attachment.data.data)
  }

  // Caso 3: Es un contenedor multiparte, así que buscamos en sus partes
  if (payload.parts) {
    for (const part of payload.parts) {
      const foundBody = await getMessageBody(gmail, userId, messageId, part)
      if (foundBody) {
        return foundBody
      }
    }
  }

  return null
}

export async function login(c: Context) {
  const authUrl = await getAuthUrl()
  return c.json({ authUrl }, 200)
}

export async function oauth2callback(c: any) {
  const token = c.req.valid('query')

  try {
    await saveToken(token)
    return c.text('Autorizacion completada. Puedes cerrar esta ventana.', 200)
  } catch (error) {
    if (error instanceof CustomError) {
      return c.json({ error: error.message, errorCode: error.errorCode }, 400)
    }
    return c.json({ error: 'Error desconocido' }, 500)
  }
}

export async function webhook(c: any) {
  console.log('📬 Webhook recibido de Gmail')
  
  try {
    const rawBody = await c.req.text()
    console.log('📄 Raw body recibido:', rawBody)
    
    const notification = JSON.parse(rawBody)
    console.log('📦 Notification parseada:', JSON.stringify(notification, null, 2))
    
    if (!notification.message || !notification.message.data) {
      console.error('❌ Falta notification.message.data')
      return c.json({ error: 'Bad Request: Missing message.data' }, 400)
    }
    
    console.log('🔓 Decodificando message.data:', notification.message.data)
    const decodedData = JSON.parse(Buffer.from(notification.message.data, 'base64').toString('utf-8'))
    console.log('✅ Datos decodificados:', JSON.stringify(decodedData, null, 2))
    
    const webhookData = GmailWebhookDataSchema.safeParse(decodedData)
    
    if (!webhookData.success) {
      console.error('❌ Validación falló:', JSON.stringify(webhookData.error, null, 2))
      return c.json({ error: 'Bad Request: Invalid webhook data', details: webhookData.error }, 400)
    }
    
    console.log('✅ Webhook data validada correctamente')
    const historyId = webhookData.data.historyId
    console.log('📌 History ID:', historyId)

    const { getToken } = await import('./gmail')
    await getToken()
    const auth = await getAuth()
    const gmail = google.gmail({ version: 'v1', auth })

    const lastHistoryId = await loadLastKnownHistoryId()
    console.log('🕐 Último History ID conocido:', lastHistoryId)
    console.log('🔍 Consultando historial desde:', lastHistoryId || historyId)

    const historyRes = await gmail.users.history.list({
      userId: 'me',
      startHistoryId: lastHistoryId || historyId,
    })

    const history = historyRes.data.history
    await saveLastKnownHistoryId(historyId)
    console.log('💾 Guardado nuevo History ID:', historyId)

    if (!history || history.length === 0) {
      console.log('📭 No se encontraron cambios en el historial. El webhook se activó, pero no hay mensajes nuevos que procesar en este rango.')
    }

    if (history && history.length > 0) {
      console.log(`📬 Procesando ${history.length} registros de historial`)
      
      for (const record of history) {
        if (record.messagesAdded) {
          console.log(`📬 Se encontraron ${record.messagesAdded.length} mensajes nuevos en el historial.`)
          
          for (const msg of record.messagesAdded) {
            if(!msg.message || !msg.message.id) {
              console.log('⚠️ Mensaje sin ID, saltando...')
              continue
            }

            console.log(`📧 Procesando mensaje ID: ${msg.message.id}`)

            const fullMsg = await gmail.users.messages.get({
              userId: 'me',
              id: msg.message.id!,
              format: 'full',
            })

            const fromHeader = fullMsg.data.payload?.headers?.find(h => h.name === 'From')
            const from = fromHeader?.value || ''
            const emailMatch = from.match(/<(.+)>/)
            const fromEmail = emailMatch ? emailMatch[1] : from
            console.log(`👤 Remitente: ${fromEmail}`)

            const filtros = await getMailFilters()
            console.log(`🔎 Filtros activos:`, filtros)

            const matchedFilter = filtros.find(filter => fromEmail.includes(filter.email))
            console.log(`🎯 ¿Coincide con filtros?: ${!!matchedFilter}`)

            if (matchedFilter) {
              const subject = fullMsg.data.payload?.headers?.find(h => h.name === 'Subject')?.value
              console.log(`📝 Asunto: ${subject}`)

              const body = await getMessageBody(gmail, 'me', msg.message.id!, fullMsg.data.payload)
              console.log(`📄 Cuerpo extraído (${body?.length || 0} caracteres)`)

              const customWebhookUrl = await getWebhookUrl()
              console.log(`🌐 Webhook personalizado configurado: ${customWebhookUrl || 'NO CONFIGURADO'}`)

              if (customWebhookUrl) {
                try {
                  // Determinar qué plantilla usar
                  let templateToUse = null

                  if (matchedFilter.templateId) {
                    // Usar plantilla específica del filtro
                    templateToUse = TemplateStorage.getById(matchedFilter.templateId)
                    console.log(`📋 Usando plantilla específica del filtro: ${matchedFilter.templateId}`)
                  } else {
                    // Usar plantilla por defecto si existe
                    const defaultTemplateId = await getDefaultTemplateId()
                    if (defaultTemplateId) {
                      templateToUse = TemplateStorage.getById(defaultTemplateId)
                      console.log(`📋 Usando plantilla por defecto: ${defaultTemplateId}`)
                    }
                  }

                  // Extraer datos si hay plantilla configurada
                  let extractedData = null
                  if (templateToUse && body) {
                    console.log(`🔍 Extrayendo datos con plantilla: ${templateToUse.nombre}`)
                    try {
                      extractedData = await procesarTexto(body, templateToUse.configuracion)
                      console.log(`✅ Datos extraídos:`, extractedData)
                    } catch (error) {
                      console.error('❌ Error al extraer datos:', error)
                    }
                  } else {
                    console.log('ℹ️ No hay plantilla configurada para este filtro. Se enviará sin extracción de datos.')
                  }

                  const payload = CustomWebhookPayloadSchema.parse({
                    from: fromEmail,
                    subject: subject,
                    body: body,
                    extractedData: extractedData
                  })
                  console.log(`📤 Enviando payload al webhook personalizado...`)
                  console.log(`📊 extractedData:`, JSON.stringify(extractedData, null, 2))

                  const response = await fetch(customWebhookUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload),
                  })
                  console.log(`✅ Respuesta del webhook: ${response.status} ${response.statusText}`)
                } catch (error) {
                  console.error('❌ Error reenviando al webhook personalizado:', error)
                }
              } else {
                console.log('⚠️ No se ha configurado una URL de webhook personalizada. Por favor, configúrala para recibir los correos filtrados.')
              }
            } else {
              console.log(`❌ El remitente ${from} no coincide con ningún filtro. Ignorando.`)
            }
          }
        }
      }
    }
  } catch (error) {
    console.error('❌ Error procesando webhook:', error)
    console.error('Stack trace:', error instanceof Error ? error.stack : 'N/A')
    return c.json({ error: 'Internal Server Error', details: error instanceof Error ? error.message : 'Unknown error' }, 500)
  }

  console.log('✅ Webhook procesado exitosamente')
  return c.text('OK', 200)
}


export async function sendMailHandler(c: any) {
  try {
    const { to, subject, body, html } = c.req.valid('json')

    if (html) {
      await sendMail(to, subject, body, html)
    } else {
      await sendMail(to, subject, body)
    }

    return c.json({ message: 'Correo enviado' }, 200)
  } catch (error) {
    if (error instanceof CustomError) {
      return c.json({ error: error.message, errorCode: error.errorCode }, 400)
    }
    return c.json({ error: 'Error desconocido' }, 500)
  }
}

export async function setCustomWebhook(c: any) {
  try {
    const { url } = c.req.valid('json')

    console.log('URL recibida para webhook personalizado:', url)
    await saveWebhookUrl(url)
    return c.json({ message: 'URL guardada correctamente' }, 200)
  } catch (error) {
    return c.json({ error: 'Error desconocido' }, 500)
  }
}

export async function getCustomWebhook(c: any) {
  try {
    const url = await getWebhookUrl()
    return c.json({ 
      url: url, 
      configured: url !== null 
    }, 200)
  } catch (error) {
    return c.json({ error: 'Error al obtener webhook' }, 500)
  }
}

export async function getMailFiltersHandler(c: any) {
  const filters = await getMailFilters()
  return c.json(filters, 200)
}

export async function addMailFilterHandler(c: any) {
  try {
    const { email, templateId } = c.req.valid('json')

    // Validar que la plantilla existe si se proporciona
    if (templateId) {
      const template = TemplateStorage.getById(templateId)
      if (!template) {
        return c.json({ error: `Plantilla con ID '${templateId}' no encontrada` }, 404)
      }
    }

    await import('./mail.storage').then(({ addMailFilter }) => addMailFilter(email, templateId))
    return c.json({ message: 'Filtro de correo creado', email, templateId }, 200)
  } catch (error) {
    if (error instanceof CustomError) {
      return c.json({ error: error.message, errorCode: error.errorCode }, 400)
    }
    return c.json({ error: 'Error al crear el filtro' }, 400)
  }
}

export async function deleteMailFilterHandler(c: any) {
  try {
    const email = c.req.param('id').replace(/"/g, '')
    await import('./mail.storage').then(({ removeMailFilter }) => removeMailFilter(email))
    return c.json({ message: `Filtro ${email} eliminado` }, 200)
  } catch (error) {
    if (error instanceof CustomError) {
      return c.json({ error: error.message, errorCode: error.errorCode }, 400)
    }
    return c.json({ error: 'Error al eliminar el filtro' }, 400)
  }
}

export async function updateMailFilterHandler(c: any) {
  try {
    const email = c.req.param('id').replace(/"/g, '')
    const { templateId } = c.req.valid('json')

    // Validar que la plantilla existe si se proporciona
    if (templateId) {
      const template = TemplateStorage.getById(templateId)
      if (!template) {
        return c.json({ error: `Plantilla con ID '${templateId}' no encontrada` }, 404)
      }
    }

    await import('./mail.storage').then(({ updateMailFilter }) => updateMailFilter(email, templateId))
    return c.json({ message: `Filtro ${email} actualizado`, email, templateId }, 200)
  } catch (error) {
    if (error instanceof CustomError) {
      return c.json({ error: error.message, errorCode: error.errorCode }, 400)
    }
    return c.json({ error: 'Error al actualizar el filtro', details: error instanceof Error ? error.message : 'Unknown' }, 400)
  }
}

export async function setDefaultTemplateHandler(c: any) {
  try {
    const { templateId } = c.req.valid('json')

    // Validar que la plantilla existe
    const template = TemplateStorage.getById(templateId)
    if (!template) {
      return c.json({ error: `Plantilla con ID '${templateId}' no encontrada` }, 404)
    }

    await import('./mail.storage').then(({ saveDefaultTemplateId }) => saveDefaultTemplateId(templateId))
    return c.json({ message: 'Plantilla por defecto configurada', templateId, templateName: template.nombre }, 200)
  } catch (error) {
    if (error instanceof CustomError) {
      return c.json({ error: error.message, errorCode: error.errorCode }, 400)
    }
    return c.json({ error: 'Error al configurar plantilla por defecto' }, 400)
  }
}

export async function getDefaultTemplateHandler(c: any) {
  try {
    const templateId = await getDefaultTemplateId()
    if (!templateId) {
      return c.json({ message: 'No hay plantilla por defecto configurada', templateId: null }, 200)
    }

    const template = TemplateStorage.getById(templateId)
    return c.json({ templateId, template }, 200)
  } catch (error) {
    return c.json({ error: 'Error al obtener plantilla por defecto' }, 500)
  }
}

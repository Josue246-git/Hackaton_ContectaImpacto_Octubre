import { createRoute, z } from '@hono/zod-openapi';
import {
  LoginResponseSchema,
  ErrorResponseSchema,
  OAuth2CallbackQuerySchema,
  SendMailResponseSchema,
  SetWebhookResponseSchema,
  MailFilterSuccessResponseSchema,
  DeleteMailFilterResponseSchema,
  SetDefaultTemplateResponseSchema,
  GmailWebhookNotificationSchema,
  SendMailRequestSchema,
  SetWebhookRequestSchema,
  WebhookConfigResponseSchema,
  MailFiltersResponseSchema,
  AddMailFilterWithTemplateRequestSchema,
} from './mail.model';

export const loginRoute = createRoute({
  method: 'get',
  path: '/login',
  tags: ['📧 Mail - Autenticación'],
  summary: 'Iniciar autenticación OAuth2 con Gmail',
  description: 'Genera la URL de autenticación OAuth2 para conectar la aplicación con Gmail. El usuario debe visitar esta URL para autorizar el acceso a su cuenta de Gmail.',
  responses: {
    200: {
      description: 'URL de autenticación generada exitosamente',
      content: {
        'application/json': {
          schema: LoginResponseSchema,
        },
      },
    },
  },
});

export const oauth2CallbackRoute = createRoute({
  method: 'get',
  path: '/oauth2callback',
  tags: ['📧 Mail - Autenticación'],
  summary: 'Callback de OAuth2',
  description: 'Endpoint de callback para completar la autenticación OAuth2 con Gmail. Este endpoint es llamado automáticamente por Google después de que el usuario autoriza la aplicación.',
  request: {
    query: OAuth2CallbackQuerySchema,
  },
  responses: {
    200: {
      description: 'Autenticación completada exitosamente. Los tokens han sido guardados.',
      content: {
        'text/plain': {
          schema: { type: 'string' },
        },
      },
    },
    400: {
      description: 'Error en la autenticación (código inválido o expirado)',
      content: {
        'application/json': {
          schema: ErrorResponseSchema,
        },
      },
    },
  },
});

export const webhookRoute = createRoute({
  method: 'post',
  path: '/webhook',
  tags: ['�� Mail - Webhooks'],
  summary: 'Webhook de Gmail/Pub/Sub',
  description: 'Recibe notificaciones push de Gmail via Google Cloud Pub/Sub cuando llegan nuevos correos. Este endpoint procesa automáticamente los correos que coinciden con los filtros configurados, extrae datos usando las plantillas asignadas y los reenvía al webhook personalizado.',
  request: {
    body: {
      content: {
        'application/json': {
          schema: GmailWebhookNotificationSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Webhook procesado correctamente. Los correos filtrados han sido procesados.',
      content: {
        'text/plain': {
          schema: { type: 'string' },
        },
      },
    },
    400: {
      description: 'Datos del webhook inválidos o mal formados',
      content: {
        'application/json': {
          schema: ErrorResponseSchema,
        },
      },
    },
  },
});

export const sendMailRoute = createRoute({
  method: 'post',
  path: '/send',
  tags: ['📧 Mail - Operaciones'],
  summary: 'Enviar correo electrónico',
  description: 'Envía un correo electrónico a través de la cuenta de Gmail autenticada. Soporta texto plano y HTML.',
  request: {
    body: {
      content: {
        'application/json': {
          schema: SendMailRequestSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Correo enviado exitosamente',
      content: {
        'application/json': {
          schema: SendMailResponseSchema,
        },
      },
    },
    400: {
      description: 'Datos inválidos o error al enviar el correo',
      content: {
        'application/json': {
          schema: ErrorResponseSchema,
        },
      },
    },
    401: {
      description: 'No autenticado. Ejecuta /mail/login primero',
      content: {
        'application/json': {
          schema: ErrorResponseSchema,
        },
      },
    },
  },
});

export const setCustomWebhookRoute = createRoute({
  method: 'post',
  path: '/custom-webhook',
  tags: ['�� Mail - Webhooks'],
  summary: 'Configurar webhook personalizado',
  description: 'Configura la URL del webhook donde se reenviarán los correos que coincidan con los filtros configurados. Los correos serán procesados, se extraerán los datos según la plantilla asignada y se enviarán a esta URL.',
  request: {
    body: {
      content: {
        'application/json': {
          schema: SetWebhookRequestSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Webhook configurado exitosamente',
      content: {
        'application/json': {
          schema: SetWebhookResponseSchema,
        },
      },
    },
    400: {
      description: 'URL inválida',
      content: {
        'application/json': {
          schema: ErrorResponseSchema,
        },
      },
    },
  },
});

export const getCustomWebhookRoute = createRoute({
  method: 'get',
  path: '/custom-webhook',
  tags: ['�� Mail - Webhooks'],
  summary: 'Obtener webhook configurado',
  description: 'Obtiene la URL del webhook personalizado actualmente configurado para recibir los correos filtrados.',
  responses: {
    200: {
      description: 'Configuración del webhook obtenida',
      content: {
        'application/json': {
          schema: WebhookConfigResponseSchema,
        },
      },
    },
  },
});

export const getMailFiltersRoute = createRoute({
  method: 'get',
  path: '/filters',
  tags: ['📧 Mail - Filtros'],
  summary: 'Obtener filtros de correo',
  description: 'Obtiene la lista completa de filtros de correo configurados con sus plantillas asociadas. Los filtros determinan qué correos serán procesados y enviados al webhook personalizado.',
  responses: {
    200: {
      description: 'Lista de filtros obtenida exitosamente',
      content: {
        'application/json': {
          schema: MailFiltersResponseSchema,
        },
      },
    },
  },
});

export const addMailFilterRoute = createRoute({
  method: 'post',
  path: '/filters',
  tags: ['📧 Mail - Filtros'],
  summary: 'Agregar filtro de correo',
  description: 'Agrega un nuevo filtro para procesar correos de un remitente específico. Opcionalmente se puede asociar una plantilla de extracción para extraer automáticamente datos estructurados del cuerpo del correo. Si no se proporciona templateId, se usará la plantilla por defecto si existe.',
  request: {
    body: {
      content: {
        'application/json': {
          schema: AddMailFilterWithTemplateRequestSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Filtro creado exitosamente',
      content: {
        'application/json': {
          schema: MailFilterSuccessResponseSchema,
        },
      },
    },
    400: {
      description: 'Datos inválidos',
      content: {
        'application/json': {
          schema: ErrorResponseSchema,
        },
      },
    },
    404: {
      description: 'Plantilla no encontrada. Usa GET /templates para ver las plantillas disponibles.',
      content: {
        'application/json': {
          schema: ErrorResponseSchema,
        },
      },
    },
  },
});

export const updateMailFilterRoute = createRoute({
  method: 'put',
  path: '/filters/{id}',
  tags: ['📧 Mail - Filtros'],
  summary: 'Actualizar filtro de correo',
  description: 'Actualiza la plantilla de extracción asociada a un filtro existente. Usa el email del filtro como ID.',
  request: {
    params: z.object({
      id: z.string().openapi({ param: { name: 'id', in: 'path' }, description: 'Email del filtro a actualizar', example: 'reportes@ong.org' }),
    }),
    body: {
      content: {
        'application/json': {
          schema: z.object({
            templateId: z.string().optional().openapi({ 
              description: 'ID de la nueva plantilla (opcional para remover la plantilla)',
              example: 'template_1234567890_abc123def' 
            }),
          }),
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Filtro actualizado exitosamente',
      content: {
        'application/json': {
          schema: MailFilterSuccessResponseSchema,
        },
      },
    },
    404: {
      description: 'Filtro o plantilla no encontrada',
      content: {
        'application/json': {
          schema: ErrorResponseSchema,
        },
      },
    },
  },
});

export const deleteMailFilterRoute = createRoute({
  method: 'delete',
  path: '/filters/{id}',
  tags: ['📧 Mail - Filtros'],
  summary: 'Eliminar filtro de correo',
  description: 'Elimina un filtro de correo existente. Los correos de este remitente ya no serán procesados ni reenviados.',
  request: {
    params: z.object({
      id: z.string().openapi({ param: { name: 'id', in: 'path' }, description: 'Email del filtro a eliminar', example: 'reportes@ong.org' }),
    }),
  },
  responses: {
    200: {
      description: 'Filtro eliminado exitosamente',
      content: {
        'application/json': {
          schema: DeleteMailFilterResponseSchema,
        },
      },
    },
    404: {
      description: 'Filtro no encontrado',
      content: {
        'application/json': {
          schema: ErrorResponseSchema,
        },
      },
    },
  },
});

export const setDefaultTemplateRoute = createRoute({
  method: 'post',
  path: '/default-template',
  tags: ['📧 Mail - Configuración'],
  summary: 'Configurar plantilla por defecto',
  description: 'Configura la plantilla de extracción que se usará automáticamente para filtros que no tengan una plantilla específica asignada. Esto permite configurar un comportamiento por defecto para todos los correos filtrados.',
  request: {
    body: {
      content: {
        'application/json': {
          schema: z.object({
            templateId: z.string().openapi({ 
              description: 'ID de la plantilla a usar por defecto',
              example: 'template_1234567890_abc123def' 
            }),
          }),
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Plantilla por defecto configurada exitosamente',
      content: {
        'application/json': {
          schema: SetDefaultTemplateResponseSchema,
        },
      },
    },
    404: {
      description: 'Plantilla no encontrada',
      content: {
        'application/json': {
          schema: ErrorResponseSchema,
        },
      },
    },
  },
});

export const getDefaultTemplateRoute = createRoute({
  method: 'get',
  path: '/default-template',
  tags: ['📧 Mail - Configuración'],
  summary: 'Obtener plantilla por defecto',
  description: 'Obtiene la plantilla de extracción configurada por defecto. Esta plantilla se usa para filtros que no tienen una plantilla específica asignada.',
  responses: {
    200: {
      description: 'Plantilla por defecto obtenida (puede ser null si no hay ninguna configurada)',
      content: {
        'application/json': {
          schema: z.object({
            success: z.literal(true).openapi({
              description: 'Indica que la operación fue exitosa'
            }),
            templateId: z.string().nullable().openapi({
              description: 'ID de la plantilla por defecto',
              example: 'template_1234567890_abc123def'
            }),
            template: z.any().nullable().openapi({
              description: 'Objeto completo de la plantilla (null si no existe)',
            }),
          }),
        },
      },
    },
  },
});

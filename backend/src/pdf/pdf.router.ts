import { OpenAPIHono } from '@hono/zod-openapi';
import { processPDFWithVision } from "./pdf";
import type { ConfiguracionExtraccion } from "../extraction/extraccion";
import { TemplateStorage } from "../extraction/templates.storage";
import { getPDFDefaultTemplateId, savePDFDefaultTemplateId } from "./pdf.storage";
import {
  processPDFRoute,
  setPDFDefaultTemplateRoute,
  getPDFDefaultTemplateRoute,
} from './pdf.routes';

const pdfRouter = new OpenAPIHono();

// @ts-ignore - Los schemas de respuesta están simplificados
pdfRouter.openapi(processPDFRoute, async (c) => {
  console.log('📄 Received request for /pdf endpoint');

  try {
    const body = await c.req.parseBody();
    const file = body['file'];
    const valoresAExtraer = body['valoresAExtraer'];
    const templateId = body['templateId'];

    if (!file || !(file instanceof File)) {
      return c.json({ 
        success: false,
        error: 'No file uploaded' 
      }, 400);
    }

    // Validar que sea un archivo PDF
    const validTypes = [
      'application/pdf',
    ];

    if (!validTypes.includes(file.type)) {
      return c.json({
        success: false,
        error: 'Tipo de archivo no válido. Por favor, sube un archivo PDF (.pdf)'
      }, 400);
    }

    // Determinar la configuración a usar: templateId, valoresAExtraer, o plantilla por defecto
    let valoresObj: ConfiguracionExtraccion = {};
    let usedTemplateInfo: { source: string; templateId?: string; templateName?: string } | null = null;

    if (templateId && valoresAExtraer) {
      return c.json({
        success: false,
        error: 'No se puede proporcionar tanto templateId como valoresAExtraer. Elige uno.',
        hint: 'Usa templateId para usar una plantilla guardada, o valoresAExtraer para configuración directa'
      }, 400);
    }

    if (templateId) {
      // Usar plantilla específica
      const templateIdStr = typeof templateId === 'string' ? templateId : String(templateId);
      const template = TemplateStorage.getById(templateIdStr);

      if (!template) {
        return c.json({
          error: `Plantilla con ID '${templateIdStr}' no encontrada`,
          hint: 'Usa GET /templates para listar las plantillas disponibles'
        }, 404);
      }

      valoresObj = template.configuracion;
      usedTemplateInfo = { source: 'specific', templateId: template.id, templateName: template.nombre };
    } else if (valoresAExtraer) {
      // Usar configuración directa
      try {
        valoresObj = typeof valoresAExtraer === 'string'
          ? JSON.parse(valoresAExtraer)
          : valoresAExtraer;

        if (typeof valoresObj !== 'object' || Array.isArray(valoresObj)) {
          return c.json({
            error: 'valoresAExtraer debe ser un objeto con campos que tengan: descripcion, tipo, y opcionalmente ejemplo',
            example: {
              "nombreProyecto": {
                "descripcion": "nombre del proyecto en el reporte",
                "tipo": "string"
              },
              "indicadores": {
                "descripcion": "array con los indicadores del reporte",
                "tipo": "array"
              }
            }
          }, 400);
        }
        usedTemplateInfo = { source: 'direct' };
      } catch (error) {
        return c.json({
          error: 'Formato inválido para valoresAExtraer. Debe ser un objeto JSON válido'
        }, 400);
      }
    } else {
      // Intentar usar plantilla por defecto
      const defaultTemplateId = await getPDFDefaultTemplateId();
      if (defaultTemplateId) {
        const template = TemplateStorage.getById(defaultTemplateId);
        if (template) {
          valoresObj = template.configuracion;
          usedTemplateInfo = { source: 'default', templateId: template.id, templateName: template.nombre };
        }
      }
    }

    // Validar que haya configuración
    if (Object.keys(valoresObj).length === 0) {
      return c.json({
        success: false,
        error: 'Debes proporcionar templateId, valoresAExtraer, o configurar una plantilla por defecto',
        hint: 'Usa POST /pdf/default-template para configurar una plantilla por defecto'
      }, 400);
    }

    // Procesar el PDF con OpenAI Vision
    const result = await processPDFWithVision(file, valoresObj, usedTemplateInfo);

    if (!result.success) {
      return c.json({
        success: false,
        error: result.error,
        fileName: result.fileName,
        templateUsed: result.templateUsed
      }, 400);
    }

    return c.json({
      success: true,
      fileName: result.fileName,
      extractedData: result.extractedData,
      templateUsed: result.templateUsed
    });

  } catch (error) {
    console.error('Error processing PDF file:', error);
    return c.json({
      error: 'Failed to process PDF file',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, 500);
  }
});

// Configurar plantilla por defecto para PDF
// @ts-ignore - Los schemas de respuesta están simplificados
pdfRouter.openapi(setPDFDefaultTemplateRoute, async (c) => {
  try {
    const body = await c.req.json();
    const { templateId } = body;

    if (!templateId || typeof templateId !== 'string') {
      return c.json({
        success: false,
        error: 'El campo templateId es requerido y debe ser un string'
      }, 400);
    }

    // Validar que la plantilla existe
    const template = TemplateStorage.getById(templateId);
    if (!template) {
      return c.json({
        success: false,
        error: `Plantilla con ID '${templateId}' no encontrada`,
        hint: 'Usa GET /templates para listar las plantillas disponibles'
      }, 404);
    }

    await savePDFDefaultTemplateId(templateId);
    return c.json({
      success: true,
      message: 'Plantilla por defecto para PDF configurada',
      templateId,
      templateName: template.nombre
    }, 200);
  } catch (error) {
    console.error('Error setting default template:', error);
    return c.json({
      error: 'Error al configurar plantilla por defecto',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, 500);
  }
});

// Obtener plantilla por defecto para PDF
// @ts-ignore - Los schemas de respuesta están simplificados
pdfRouter.openapi(getPDFDefaultTemplateRoute, async (c) => {
  try {
    const templateId = await getPDFDefaultTemplateId();

    if (!templateId) {
      return c.json({
        success: true,
        message: 'No hay plantilla por defecto configurada para PDF',
        templateId: null,
        template: null
      }, 200);
    }

    const template = TemplateStorage.getById(templateId);

    if (!template) {
      return c.json({
        success: false,
        message: 'La plantilla por defecto configurada ya no existe',
        templateId: null,
        template: null
      }, 200);
    }

    return c.json({
      success: true,
      templateId,
      template
    }, 200);
  } catch (error) {
    console.error('Error getting default template:', error);
    return c.json({
      error: 'Error al obtener plantilla por defecto',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, 500);
  }
});

export { pdfRouter };

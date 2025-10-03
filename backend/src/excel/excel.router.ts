import { OpenAPIHono } from '@hono/zod-openapi';
import { processExcelFile } from "./excel";
import { procesarTexto, type ConfiguracionExtraccion } from "../extraction/extraccion";
import { TemplateStorage } from "../extraction/templates.storage";
import { getExcelDefaultTemplateId, saveExcelDefaultTemplateId } from "./excel.storage";
import {
  processExcelRoute,
  setExcelDefaultTemplateRoute,
  getExcelDefaultTemplateRoute,
} from './excel.routes';

const excelRouter = new OpenAPIHono();

// @ts-ignore - Los schemas de respuesta están simplificados
excelRouter.openapi(processExcelRoute, async (c) => {
  console.log('📊 Received request for /excel endpoint');
  
  try {
    const body = await c.req.parseBody();
    const file = body['file'];
    const templateId = body['templateId'];

    if (!file || !(file instanceof File)) {
      return c.json({
        success: false,
        error: 'No se subió ningún archivo',
        hint: 'Debes proporcionar un archivo Excel'
      }, 400);
    }

    // Validar que sea un archivo Excel
    const validTypes = [
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx
      'application/vnd.ms-excel', // .xls
    ];

    if (!validTypes.includes(file.type)) {
      return c.json({
        success: false,
        error: 'Tipo de archivo no válido',
        hint: 'Por favor, sube un archivo de Excel (.xlsx o .xls)'
      }, 400);
    }

    // Determinar la configuración a usar: templateId o plantilla por defecto
    let valoresObj: ConfiguracionExtraccion = {};
    let usedTemplateInfo: { source: string; templateId?: string; templateName?: string } | null = null;

    if (templateId) {
      // Usar plantilla específica
      const templateIdStr = typeof templateId === 'string' ? templateId : String(templateId);
      const template = TemplateStorage.getById(templateIdStr);

      if (!template) {
        return c.json({
          success: false,
          error: `Plantilla con ID '${templateIdStr}' no encontrada`,
          hint: 'Usa GET /templates para listar las plantillas disponibles'
        }, 404);
      }

      valoresObj = template.configuracion;
      usedTemplateInfo = { source: 'specific', templateId: template.id, templateName: template.nombre };
    } else {
      // Usar plantilla por defecto
      const defaultTemplateId = await getExcelDefaultTemplateId();

      if (!defaultTemplateId) {
        return c.json({
          success: false,
          error: 'No hay plantilla configurada',
          hint: 'Proporciona un templateId o configura una plantilla por defecto con POST /excel/default-template'
        }, 400);
      }

      const template = TemplateStorage.getById(defaultTemplateId);

      if (!template) {
        return c.json({
          success: false,
          error: 'La plantilla por defecto configurada no existe',
          hint: 'Configura una nueva plantilla por defecto con POST /excel/default-template'
        }, 400);
      }

      valoresObj = template.configuracion;
      usedTemplateInfo = { source: 'default', templateId: template.id, templateName: template.nombre };
    }

    // Procesar el archivo Excel y generar Markdown
    const result = await processExcelFile(file);
    const md = result.markdown;

    // Procesar con IA usando la plantilla
    let extractedData = null;
    if (Object.keys(valoresObj).length > 0) {
      extractedData = await procesarTexto(md, valoresObj);
    }

    return c.json({
      success: true,
      fileName: result.fileName,
      markdown: md,
      extractedData: extractedData,
      templateUsed: usedTemplateInfo,
    });
  } catch (error) {
    console.error('❌ Error processing Excel file:', error);
    return c.json({ 
      success: false,
      error: 'Failed to process Excel file',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, 500);
  }
});

// @ts-ignore - Los schemas de respuesta están simplificados
excelRouter.openapi(setExcelDefaultTemplateRoute, async (c) => {
  try {
    const body = await c.req.json();
    const { templateId } = body;

    // Validar que la plantilla existe
    const template = TemplateStorage.getById(templateId);
    if (!template) {
      return c.json({
        success: false,
        error: `Plantilla con ID '${templateId}' no encontrada`,
        hint: 'Usa GET /templates para listar las plantillas disponibles'
      }, 404);
    }

    await saveExcelDefaultTemplateId(templateId);
    return c.json({
      success: true,
      message: 'Plantilla por defecto para Excel configurada',
      templateId,
      templateName: template.nombre
    }, 200);
  } catch (error) {
    console.error('❌ Error setting default template:', error);
    return c.json({
      success: false,
      error: 'Error al configurar plantilla por defecto',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, 500);
  }
});

// Obtener plantilla por defecto para Excel
// @ts-ignore - Los schemas de respuesta están simplificados
excelRouter.openapi(getExcelDefaultTemplateRoute, async (c) => {
  try {
    const templateId = await getExcelDefaultTemplateId();

    if (!templateId) {
      return c.json({
        success: true,
        templateId: null,
        template: null
      }, 200);
    }

    const template = TemplateStorage.getById(templateId);

    return c.json({
      success: true,
      templateId,
      template
    }, 200);
  } catch (error) {
    console.error('❌ Error getting default template:', error);
    return c.json({
      success: false,
      error: 'Error al obtener plantilla por defecto',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, 500);
  }
});

export { excelRouter };
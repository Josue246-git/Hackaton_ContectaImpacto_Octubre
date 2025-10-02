import { Hono } from "hono";
import { processExcelFile } from "./excel";
import { procesarTexto, type ConfiguracionExtraccion } from "../extraction/extraccion";
import { TemplateStorage } from "../extraction/templates.storage";
import { getExcelDefaultTemplateId, saveExcelDefaultTemplateId } from "./excel.storage";

const excelRouter = new Hono()

excelRouter.post('/', async (c) => {
    console.log('Received request for /excel endpoint');
  
  try {
    const body = await c.req.parseBody();
    const file = body['file'];
    const valoresAExtraer = body['valoresAExtraer'];
    const templateId = body['templateId'];

    if (!file || !(file instanceof File)) {
      return c.json({ error: 'No file uploaded' }, 400);
    }

    // Validar que sea un archivo Excel
    const validTypes = [
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx
      'application/vnd.ms-excel', // .xls
    ];

    if (!validTypes.includes(file.type)) {
      return c.json({
        error: 'Tipo de archivo no válido. Por favor, sube un archivo de Excel (.xlsx o .xls)'
      }, 400);
    }

    // Determinar la configuración a usar: templateId, valoresAExtraer, o plantilla por defecto
    let valoresObj: ConfiguracionExtraccion = {};
    let usedTemplateInfo: { source: string; templateId?: string; templateName?: string } | null = null;

    if (templateId && valoresAExtraer) {
      return c.json({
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
              "nombre": {
                "descripcion": "nombre completo de la persona",
                "tipo": "string"
              },
              "edad": {
                "descripcion": "edad en años",
                "tipo": "number"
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
      const defaultTemplateId = await getExcelDefaultTemplateId();
      if (defaultTemplateId) {
        const template = TemplateStorage.getById(defaultTemplateId);
        if (template) {
          valoresObj = template.configuracion;
          usedTemplateInfo = { source: 'default', templateId: template.id, templateName: template.nombre };
        }
      }
    }

    // Procesar el archivo Excel y generar Markdown
    const result = await processExcelFile(file);

    const md = result.markdown;

    // Procesar con IA si se proporcionaron valores a extraer
    let extractedData = null;
    if (Object.keys(valoresObj).length > 0) {
      extractedData = await procesarTexto(md, valoresObj);
    }

    return c.json({
      success: true,
      fileName: result.fileName,
      totalSheets: result.sheets.length,
      markdown: md,
      extractedData: extractedData,
      templateUsed: usedTemplateInfo,
      sheets: result.sheets.map(sheet => ({
        name: sheet.sheetName,
        headers: sheet.headers,
        rowCount: sheet.rows.length
      }))
    });
  } catch (error) {
    console.error('Error processing Excel file:', error);
    return c.json({ 
      error: 'Failed to process Excel file',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, 500);
  }
})

// Configurar plantilla por defecto para Excel
excelRouter.post('/default-template', async (c) => {
  try {
    const body = await c.req.json();
    const { templateId } = body;

    if (!templateId || typeof templateId !== 'string') {
      return c.json({
        error: 'El campo templateId es requerido y debe ser un string'
      }, 400);
    }

    // Validar que la plantilla existe
    const template = TemplateStorage.getById(templateId);
    if (!template) {
      return c.json({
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
    console.error('Error setting default template:', error);
    return c.json({
      error: 'Error al configurar plantilla por defecto',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, 500);
  }
});

// Obtener plantilla por defecto para Excel
excelRouter.get('/default-template', async (c) => {
  try {
    const templateId = await getExcelDefaultTemplateId();

    if (!templateId) {
      return c.json({
        success: true,
        message: 'No hay plantilla por defecto configurada para Excel',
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

export { excelRouter };
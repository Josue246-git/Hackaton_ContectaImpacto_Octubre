import { createRoute, z } from '@hono/zod-openapi';
import {
  ExcelProcessSuccessResponseSchema,
  ErrorResponseSchema,
  SetExcelDefaultTemplateRequestSchema,
  ExcelDefaultTemplateResponseSchema,
  ExcelGetDefaultTemplateResponseSchema,
} from './excel.model';

export const processExcelRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['📊 Excel - Procesamiento'],
  summary: 'Procesar archivo Excel',
  description: 'Procesa un archivo Excel (.xlsx o .xls), lo convierte a Markdown y extrae datos estructurados usando una plantilla. Puedes usar una plantilla específica (templateId), configuración directa (valoresAExtraer), o la plantilla por defecto.',
  request: {
    body: {
      content: {
        'multipart/form-data': {
          schema: z.object({
            file: z.instanceof(File).openapi({
              description: 'Archivo Excel a procesar',
              type: 'string',
              format: 'binary'
            }),
            templateId: z.string().optional().openapi({
              description: 'ID de la plantilla de extracción (opcional)',
              example: 'template_1234567890_abc123def'
            }),
            valoresAExtraer: z.string().optional().openapi({
              description: 'JSON con configuración de extracción (opcional, no usar con templateId)',
              example: '{"totalBeneficiarios": {"descripcion": "número total de beneficiarios", "tipo": "number"}}'
            }),
          }),
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Archivo procesado exitosamente. Retorna el contenido en Markdown y los datos extraídos.',
      content: {
        'application/json': {
          schema: ExcelProcessSuccessResponseSchema,
        },
      },
    },
    400: {
      description: 'Error en la solicitud: archivo inválido, plantilla no encontrada, o configuración incorrecta',
      content: {
        'application/json': {
          schema: ErrorResponseSchema,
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
    500: {
      description: 'Error interno al procesar el archivo',
      content: {
        'application/json': {
          schema: ErrorResponseSchema,
        },
      },
    },
  },
});

export const setExcelDefaultTemplateRoute = createRoute({
  method: 'post',
  path: '/default-template',
  tags: ['📊 Excel - Configuración'],
  summary: 'Configurar plantilla por defecto para Excel',
  description: 'Configura la plantilla de extracción que se usará por defecto cuando se procesen archivos Excel sin especificar templateId ni valoresAExtraer.',
  request: {
    body: {
      content: {
        'application/json': {
          schema: SetExcelDefaultTemplateRequestSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Plantilla por defecto configurada exitosamente',
      content: {
        'application/json': {
          schema: ExcelDefaultTemplateResponseSchema,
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
    500: {
      description: 'Error interno al configurar la plantilla',
      content: {
        'application/json': {
          schema: ErrorResponseSchema,
        },
      },
    },
  },
});

export const getExcelDefaultTemplateRoute = createRoute({
  method: 'get',
  path: '/default-template',
  tags: ['📊 Excel - Configuración'],
  summary: 'Obtener plantilla por defecto para Excel',
  description: 'Obtiene la plantilla de extracción configurada por defecto para archivos Excel.',
  responses: {
    200: {
      description: 'Plantilla por defecto obtenida (puede ser null si no hay ninguna configurada)',
      content: {
        'application/json': {
          schema: ExcelGetDefaultTemplateResponseSchema,
        },
      },
    },
    500: {
      description: 'Error interno al obtener la plantilla',
      content: {
        'application/json': {
          schema: ErrorResponseSchema,
        },
      },
    },
  },
});

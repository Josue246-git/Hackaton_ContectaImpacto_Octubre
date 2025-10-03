import { createRoute } from '@hono/zod-openapi';
import {
  PDFProcessSuccessResponseSchema,
  ErrorResponseSchema,
  SetPDFDefaultTemplateRequestSchema,
  PDFDefaultTemplateResponseSchema,
  PDFGetDefaultTemplateResponseSchema,
} from './pdf.model';
import { z } from 'zod';

export const processPDFRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['📄 PDF - Procesamiento'],
  summary: 'Procesar archivo PDF',
  description: `Procesa un archivo PDF usando OpenAI Vision API y extrae datos estructurados usando una plantilla.

**Uso**:
1. **Con plantilla específica**: Proporciona \`templateId\` de una plantilla creada en \`/templates\`
2. **Con plantilla por defecto**: No proporciones \`templateId\` y se usará la plantilla configurada por defecto

**Requisitos**:
- Plantilla configurada (específica o por defecto)
- OpenAI API Key configurada`,
  request: {
    body: {
      content: {
        'multipart/form-data': {
          schema: z.object({
            file: z.instanceof(File).openapi({
              description: 'Archivo PDF a procesar',
              type: 'string',
              format: 'binary'
            }),
            templateId: z.string().optional().openapi({
              description: 'ID de la plantilla de extracción (opcional, usa plantilla por defecto si no se especifica)',
              example: 'template_1234567890_abc123def'
            }),
          }),
        },
      },
    },
  },
  responses: {
    200: {
      description: 'PDF procesado exitosamente. Retorna los datos extraídos usando OpenAI Vision.',
      content: {
        'application/json': {
          schema: PDFProcessSuccessResponseSchema,
        },
      },
    },
    400: {
      description: 'Error en la solicitud: archivo inválido, tipo de archivo incorrecto, o no hay plantilla configurada',
      content: {
        'application/json': {
          schema: ErrorResponseSchema,
        },
      },
    },
    404: {
      description: 'Plantilla no encontrada. Usa GET /templates para listar plantillas disponibles.',
      content: {
        'application/json': {
          schema: ErrorResponseSchema,
        },
      },
    },
    500: {
      description: 'Error interno al procesar el archivo o error con OpenAI API',
      content: {
        'application/json': {
          schema: ErrorResponseSchema,
        },
      },
    },
  },
});

export const setPDFDefaultTemplateRoute = createRoute({
  method: 'post',
  path: '/default-template',
  tags: ['📄 PDF - Configuración'],
  summary: 'Configurar plantilla por defecto para PDF',
  description: 'Configura la plantilla de extracción que se usará por defecto cuando se procesen archivos PDF sin especificar templateId.',
  request: {
    body: {
      content: {
        'application/json': {
          schema: SetPDFDefaultTemplateRequestSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Plantilla por defecto configurada exitosamente',
      content: {
        'application/json': {
          schema: PDFDefaultTemplateResponseSchema,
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

export const getPDFDefaultTemplateRoute = createRoute({
  method: 'get',
  path: '/default-template',
  tags: ['📄 PDF - Configuración'],
  summary: 'Obtener plantilla por defecto para PDF',
  description: 'Obtiene la plantilla de extracción configurada por defecto para archivos PDF.',
  responses: {
    200: {
      description: 'Plantilla por defecto obtenida (puede ser null si no hay ninguna configurada)',
      content: {
        'application/json': {
          schema: PDFGetDefaultTemplateResponseSchema,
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

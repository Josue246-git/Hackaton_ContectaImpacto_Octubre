import { z } from '@hono/zod-openapi';

// Request Schemas
export const ProcessPDFRequestSchema = z.object({
  file: z.instanceof(File).openapi({
    description: 'Archivo PDF a procesar',
    type: 'string',
    format: 'binary'
  }),
  templateId: z.string().optional().openapi({
    description: 'ID de la plantilla de extracción a usar (opcional)',
    example: 'template_1234567890_abc123def'
  }),
  valoresAExtraer: z.string().optional().openapi({
    description: 'Configuración de extracción en formato JSON (opcional). No usar junto con templateId.',
    example: '{"nombreProyecto": {"descripcion": "nombre del proyecto", "tipo": "string"}}'
  }),
}).openapi('ProcessPDFRequest');

export const SetPDFDefaultTemplateRequestSchema = z.object({
  templateId: z.string().openapi({
    description: 'ID de la plantilla a usar por defecto para archivos PDF',
    example: 'template_1234567890_abc123def'
  }),
}).openapi('SetPDFDefaultTemplateRequest');

// Response Schemas
export const PDFProcessSuccessResponseSchema = z.object({
  success: z.literal(true).openapi({
    description: 'Indica que el procesamiento fue exitoso'
  }),
  fileName: z.string().openapi({
    description: 'Nombre del archivo procesado',
    example: 'informe_impacto_2024.pdf'
  }),
  extractedData: z.record(z.string(), z.any()).openapi({
    description: 'Datos extraídos del PDF usando la plantilla',
    example: {
      nombreProyecto: 'Educación Rural',
      beneficiarios: 150,
      presupuesto: 50000,
      indicadores: ['asistencia', 'graduación', 'satisfacción']
    }
  }),
  templateUsed: z.object({
    source: z.enum(['specific', 'direct', 'default']).openapi({
      description: 'Origen de la configuración usada'
    }),
    templateId: z.string().optional().openapi({
      description: 'ID de la plantilla usada'
    }),
    templateName: z.string().optional().openapi({
      description: 'Nombre de la plantilla usada'
    }),
  }).optional().openapi({
    description: 'Información sobre la plantilla usada'
  }),
}).openapi('PDFProcessSuccessResponse', {
  description: 'Respuesta exitosa del procesamiento de archivo PDF'
});

export const PDFDefaultTemplateResponseSchema = z.object({
  success: z.literal(true).openapi({
    description: 'Indica que la operación fue exitosa'
  }),
  message: z.string().openapi({
    description: 'Mensaje descriptivo',
    example: 'Plantilla por defecto configurada exitosamente'
  }),
  templateId: z.string().openapi({
    description: 'ID de la plantilla configurada',
    example: 'template_1234567890_abc123def'
  }),
  templateName: z.string().openapi({
    description: 'Nombre de la plantilla configurada',
    example: 'Plantilla Informes PDF ONG'
  }),
}).openapi('PDFDefaultTemplateResponse');

export const PDFGetDefaultTemplateResponseSchema = z.object({
  success: z.literal(true).openapi({
    description: 'Indica que la operación fue exitosa'
  }),
  templateId: z.string().nullable().openapi({
    description: 'ID de la plantilla por defecto (null si no hay ninguna configurada)',
    example: 'template_1234567890_abc123def'
  }),
  template: z.any().nullable().openapi({
    description: 'Objeto completo de la plantilla (null si no existe)'
  }),
}).openapi('PDFGetDefaultTemplateResponse');

export const ErrorResponseSchema = z.object({
  success: z.literal(false).optional().openapi({
    description: 'Indica que la operación falló'
  }),
  error: z.string().openapi({
    description: 'Mensaje de error descriptivo',
    example: 'Tipo de archivo no válido'
  }),
  hint: z.string().optional().openapi({
    description: 'Sugerencia para resolver el error',
    example: 'Por favor, sube un archivo PDF (.pdf)'
  }),
  details: z.any().optional().openapi({
    description: 'Detalles adicionales del error'
  }),
}).openapi('ErrorResponse', {
  description: 'Respuesta de error estándar'
});

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>;

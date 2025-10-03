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
    description: `Configuración de extracción como objeto JSON en formato string (opcional, no usar con templateId).

**Formato**: String JSON con la estructura de campos a extraer.

**Ejemplo básico**:
\`\`\`json
{
  "nombreProyecto": {
    "descripcion": "Nombre del proyecto",
    "tipo": "string",
    "ejemplo": "Reforestación Amazónica"
  },
  "monto": {
    "descripcion": "Presupuesto en dólares",
    "tipo": "number",
    "ejemplo": "50000"
  }
}
\`\`\`

**Tipos disponibles**: string, number, array, object, boolean

**Tip**: Es más fácil crear primero una plantilla en \`/templates\` y luego usar el \`templateId\``,
    examples: {
      'Básico': {
        value: JSON.stringify({
          "nombreProyecto": {
            "descripcion": "Nombre del proyecto",
            "tipo": "string",
            "ejemplo": "Educación Rural"
          },
          "beneficiarios": {
            "descripcion": "Número de beneficiarios",
            "tipo": "number",
            "ejemplo": "150"
          }
        }, null, 2)
      },
      'Completo': {
        value: JSON.stringify({
          "nombreProyecto": {
            "descripcion": "Nombre del proyecto en el reporte",
            "tipo": "string",
            "ejemplo": "Reforestación Amazónica"
          },
          "organizacion": {
            "descripcion": "Nombre de la organización ejecutora",
            "tipo": "string",
            "ejemplo": "EcoVerde ONG"
          },
          "presupuesto": {
            "descripcion": "Presupuesto total del proyecto en dólares",
            "tipo": "number",
            "ejemplo": "50000"
          },
          "beneficiarios": {
            "descripcion": "Número total de beneficiarios",
            "tipo": "number",
            "ejemplo": "350"
          },
          "ubicacion": {
            "descripcion": "Ubicación geográfica del proyecto",
            "tipo": "object",
            "ejemplo": "{\"pais\": \"Ecuador\", \"region\": \"Amazonía\", \"comunidad\": \"San Rafael\"}"
          },
          "actividades": {
            "descripcion": "Lista de actividades principales",
            "tipo": "array",
            "ejemplo": "[\"Capacitación comunitaria\", \"Reforestación\", \"Monitoreo ambiental\"]"
          },
          "completado": {
            "descripcion": "Si el proyecto está completado",
            "tipo": "boolean",
            "ejemplo": "false"
          }
        }, null, 2)
      }
    },
    type: 'string',
    format: 'json',
    contentMediaType: 'application/json'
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

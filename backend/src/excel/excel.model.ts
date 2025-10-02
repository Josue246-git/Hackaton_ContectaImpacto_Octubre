import { z } from '@hono/zod-openapi';

// Configuration Extraction Schema
export const ExtractionFieldConfigSchema = z.object({
  descripcion: z.string().openapi({
    description: 'Descripción del campo a extraer',
    example: 'Nombre completo del beneficiario'
  }),
  tipo: z.enum(['string', 'number', 'array', 'object', 'boolean']).openapi({
    description: 'Tipo de dato esperado',
    example: 'string'
  }),
  ejemplo: z.string().optional().openapi({
    description: 'Ejemplo del valor esperado (opcional)',
    example: 'Juan Pérez'
  }),
}).openapi('ExtractionFieldConfig', {
  description: 'Configuración de un campo individual para extracción de datos'
});

export const ConfiguracionExtraccionSchema = z.record(
  z.string(),
  ExtractionFieldConfigSchema
).openapi('ConfiguracionExtraccion', {
  description: 'Configuración completa de extracción con múltiples campos',
  example: {
    nombreBeneficiario: {
      descripcion: 'Nombre completo del beneficiario',
      tipo: 'string',
      ejemplo: 'Juan Pérez'
    },
    cantidadDonacion: {
      descripcion: 'Monto de la donación',
      tipo: 'number',
      ejemplo: '1000'
    }
  }
});

export type ConfiguracionExtraccion = z.infer<typeof ConfiguracionExtraccionSchema>;

// Request Schemas
export const ProcessExcelRequestSchema = z.object({
  file: z.instanceof(File).openapi({
    description: 'Archivo Excel a procesar (.xlsx o .xls)',
    type: 'string',
    format: 'binary'
  }),
  templateId: z.string().optional().openapi({
    description: 'ID de la plantilla de extracción a usar (opcional)',
    example: 'template_1234567890_abc123def'
  }),
  valoresAExtraer: z.string().optional().openapi({
    description: 'Configuración de extracción en formato JSON (opcional). No usar junto con templateId.',
    example: '{"nombre": {"descripcion": "nombre del beneficiario", "tipo": "string"}}'
  }),
}).openapi('ProcessExcelRequest');

export const SetExcelDefaultTemplateRequestSchema = z.object({
  templateId: z.string().openapi({
    description: 'ID de la plantilla a usar por defecto para archivos Excel',
    example: 'template_1234567890_abc123def'
  }),
}).openapi('SetExcelDefaultTemplateRequest');

// Response Schemas
export const ExcelProcessSuccessResponseSchema = z.object({
  success: z.literal(true).openapi({
    description: 'Indica que el procesamiento fue exitoso'
  }),
  fileName: z.string().openapi({
    description: 'Nombre del archivo procesado',
    example: 'informe_beneficiarios.xlsx'
  }),
  markdown: z.string().openapi({
    description: 'Contenido del Excel convertido a formato Markdown',
    example: '# Sheet1\n\n| Nombre | Edad | Ciudad |\n|--------|------|--------|\n| Juan | 25 | Lima |'
  }),
  extractedData: z.record(z.string(), z.any()).optional().openapi({
    description: 'Datos extraídos del archivo usando la plantilla',
    example: {
      totalBeneficiarios: 150,
      montoTotal: 50000,
      proyectos: ['Educación', 'Salud']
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
}).openapi('ExcelProcessSuccessResponse', {
  description: 'Respuesta exitosa del procesamiento de archivo Excel'
});

export const ExcelDefaultTemplateResponseSchema = z.object({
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
    example: 'Plantilla Informes Excel ONG'
  }),
}).openapi('ExcelDefaultTemplateResponse');

export const ExcelGetDefaultTemplateResponseSchema = z.object({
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
}).openapi('ExcelGetDefaultTemplateResponse');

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
    example: 'Por favor, sube un archivo de Excel (.xlsx o .xls)'
  }),
  details: z.any().optional().openapi({
    description: 'Detalles adicionales del error'
  }),
}).openapi('ErrorResponse', {
  description: 'Respuesta de error estándar'
});

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>;

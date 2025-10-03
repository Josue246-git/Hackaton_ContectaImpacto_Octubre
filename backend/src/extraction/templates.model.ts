import { z } from '@hono/zod-openapi';

// ============================================================================
// SCHEMAS DE CONFIGURACIÓN
// ============================================================================

export const CampoConfigSchema = z.object({
  descripcion: z.string().openapi({
    description: 'Descripción del campo a extraer',
    example: 'Nombre completo del beneficiario',
  }),
  tipo: z.enum(['string', 'number', 'array', 'object', 'boolean']).openapi({
    description: 'Tipo de dato del campo',
    example: 'string',
  }),
  ejemplo: z.string().optional().openapi({
    description: 'Ejemplo de cómo debería verse el dato',
    example: 'Juan Pérez',
  }),
}).openapi('CampoConfig', {
  description: 'Configuración de un campo individual de extracción',
});

export const ConfiguracionExtraccionSchema = z.record(z.string(), CampoConfigSchema).openapi('ConfiguracionExtraccion', {
  description: `Configuración completa de campos a extraer del documento.

**Estructura**: Objeto donde cada llave es el nombre del campo y el valor es la configuración del campo.

**Ejemplo de uso**:
\`\`\`json
{
  "nombre_beneficiario": {
    "descripcion": "Nombre completo del beneficiario",
    "tipo": "string",
    "ejemplo": "Juan Pérez"
  },
  "monto": {
    "descripcion": "Monto de la donación en dólares",
    "tipo": "number",
    "ejemplo": "50"
  },
  "items": {
    "descripcion": "Lista de artículos donados",
    "tipo": "array",
    "ejemplo": "['arroz', 'frijoles', 'aceite']"
  },
  "direccion": {
    "descripcion": "Dirección completa del beneficiario",
    "tipo": "object",
    "ejemplo": "{ 'calle': 'Av. Principal', 'numero': '123', 'ciudad': 'Quito' }"
  },
  "activo": {
    "descripcion": "Si el beneficiario está activo",
    "tipo": "boolean",
    "ejemplo": "true"
  }
}
\`\`\`

**Tipos disponibles**: string, number, array, object, boolean`,
  example: {
    nombre_beneficiario: {
      descripcion: 'Nombre completo del beneficiario',
      tipo: 'string',
      ejemplo: 'Juan Pérez',
    },
    monto: {
      descripcion: 'Monto de la donación en dólares',
      tipo: 'number',
      ejemplo: '50',
    },
    fecha: {
      descripcion: 'Fecha de la donación',
      tipo: 'string',
      ejemplo: '2025-10-02',
    },
    items: {
      descripcion: 'Lista de artículos donados',
      tipo: 'array',
      ejemplo: '["arroz", "frijoles", "aceite"]',
    },
  },
});

// ============================================================================
// SCHEMAS DE PLANTILLA
// ============================================================================

export const TemplateSchema = z.object({
  id: z.string().openapi({
    description: 'Identificador único de la plantilla',
    example: 'template_1696234567890_abc123',
  }),
  nombre: z.string().openapi({
    description: 'Nombre descriptivo de la plantilla',
    example: 'Formulario de Donaciones',
  }),
  descripcion: z.string().optional().openapi({
    description: 'Descripción opcional de para qué sirve la plantilla',
    example: 'Extrae datos de correos electrónicos sobre donaciones',
  }),
  configuracion: ConfiguracionExtraccionSchema,
  createdAt: z.string().openapi({
    description: 'Fecha de creación de la plantilla (ISO 8601)',
    example: '2025-10-02T10:30:00.000Z',
  }),
  updatedAt: z.string().openapi({
    description: 'Fecha de última actualización de la plantilla (ISO 8601)',
    example: '2025-10-02T10:30:00.000Z',
  }),
}).openapi('Template', {
  description: 'Plantilla de extracción de datos',
});

// ============================================================================
// REQUEST SCHEMAS
// ============================================================================

export const CreateTemplateRequestSchema = z.object({
  nombre: z.string().min(1).openapi({
    description: 'Nombre descriptivo de la plantilla',
    example: 'Plantilla de Beneficiarios',
  }),
  descripcion: z.string().optional().openapi({
    description: 'Descripción opcional de la plantilla',
    example: 'Plantilla para extraer datos de beneficiarios de un programa social',
  }),
  configuracion: ConfiguracionExtraccionSchema,
}).openapi('CreateTemplateRequest', {
  description: 'Datos necesarios para crear una nueva plantilla de extracción',
});

export const UpdateTemplateRequestSchema = z.object({
  nombre: z.string().min(1).optional().openapi({
    description: 'Nuevo nombre de la plantilla',
    example: 'Plantilla Actualizada',
  }),
  descripcion: z.string().optional().openapi({
    description: 'Nueva descripción de la plantilla',
    example: 'Descripción actualizada',
  }),
  configuracion: ConfiguracionExtraccionSchema.optional(),
}).openapi('UpdateTemplateRequest', {
  description: 'Datos para actualizar una plantilla existente. Todos los campos son opcionales.',
});

// ============================================================================
// RESPONSE SCHEMAS
// ============================================================================

export const TemplateResponseSchema = z.object({
  success: z.literal(true),
  template: TemplateSchema,
}).openapi('TemplateResponse', {
  description: 'Respuesta exitosa con una plantilla',
});

export const TemplatesListResponseSchema = z.object({
  success: z.literal(true),
  count: z.number().openapi({
    description: 'Cantidad total de plantillas',
    example: 5,
  }),
  templates: z.array(TemplateSchema),
}).openapi('TemplatesListResponse', {
  description: 'Respuesta exitosa con la lista de todas las plantillas',
});

export const CreateTemplateResponseSchema = z.object({
  success: z.literal(true),
  message: z.string().openapi({
    description: 'Mensaje de confirmación',
    example: 'Plantilla creada exitosamente',
  }),
  template: TemplateSchema,
}).openapi('CreateTemplateResponse', {
  description: 'Respuesta exitosa al crear una plantilla',
});

export const UpdateTemplateResponseSchema = z.object({
  success: z.literal(true),
  message: z.string().openapi({
    description: 'Mensaje de confirmación',
    example: 'Plantilla actualizada exitosamente',
  }),
  template: TemplateSchema,
}).openapi('UpdateTemplateResponse', {
  description: 'Respuesta exitosa al actualizar una plantilla',
});

export const DeleteTemplateResponseSchema = z.object({
  success: z.literal(true),
  message: z.string().openapi({
    description: 'Mensaje de confirmación',
    example: 'Plantilla eliminada exitosamente',
  }),
}).openapi('DeleteTemplateResponse', {
  description: 'Respuesta exitosa al eliminar una plantilla',
});

// ============================================================================
// ERROR SCHEMAS
// ============================================================================

export const TemplateErrorResponseSchema = z.object({
  success: z.literal(false),
  error: z.string().openapi({
    description: 'Mensaje de error descriptivo',
    example: 'Plantilla no encontrada',
  }),
  details: z.string().optional().openapi({
    description: 'Detalles adicionales del error',
    example: 'El ID proporcionado no corresponde a ninguna plantilla existente',
  }),
  example: z.record(z.string(), z.any()).optional().openapi({
    description: 'Ejemplo de la estructura correcta',
  }),
}).openapi('TemplateErrorResponse', {
  description: 'Respuesta de error en operaciones con plantillas',
});

export const TemplateValidationErrorSchema = z.object({
  success: z.literal(false),
  error: z.string().openapi({
    description: 'Mensaje de error de validación',
    example: "El campo 'nombre' es requerido y debe ser un string no vacío",
  }),
  example: z.record(z.string(), z.any()).optional().openapi({
    description: 'Ejemplo de la estructura correcta',
    example: {
      campo_ejemplo: {
        descripcion: 'Descripción del campo',
        tipo: 'string',
        ejemplo: 'Opcional',
      },
    },
  }),
}).openapi('TemplateValidationError', {
  description: 'Error de validación al crear o actualizar una plantilla',
});

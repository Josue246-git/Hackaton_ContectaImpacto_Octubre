import { createRoute, z } from '@hono/zod-openapi';
import {
  TemplatesListResponseSchema,
  TemplateResponseSchema,
  CreateTemplateRequestSchema,
  CreateTemplateResponseSchema,
  UpdateTemplateRequestSchema,
  UpdateTemplateResponseSchema,
  DeleteTemplateResponseSchema,
  TemplateErrorResponseSchema,
  TemplateValidationErrorSchema,
} from './templates.model';

// ============================================================================
// LISTAR TODAS LAS PLANTILLAS
// ============================================================================

export const listTemplatesRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['📋 Templates'],
  summary: 'Listar todas las plantillas de extracción',
  description: `
Obtiene la lista completa de plantillas de extracción disponibles en el sistema.

Las plantillas definen qué campos extraer de correos, Excel o PDFs. 
Cada plantilla especifica:
- Nombre y tipo de cada campo
- Descripción de qué buscar
- Ejemplos de datos esperados

**Caso de uso:** Ver todas las plantillas disponibles antes de procesar documentos o configurar filtros de correo.
  `.trim(),
  responses: {
    200: {
      description: 'Lista de plantillas obtenida exitosamente',
      content: {
        'application/json': {
          schema: TemplatesListResponseSchema,
        },
      },
    },
  },
});

// ============================================================================
// OBTENER PLANTILLA POR ID
// ============================================================================

export const getTemplateRoute = createRoute({
  method: 'get',
  path: '/:id',
  tags: ['📋 Templates'],
  summary: 'Obtener una plantilla específica por ID',
  description: `
Obtiene los detalles completos de una plantilla de extracción específica.

**Caso de uso:** Consultar la configuración de una plantilla antes de usarla en un filtro de correo o para procesar un documento.
  `.trim(),
  request: {
    params: z.object({
      id: z.string().openapi({
        description: 'ID único de la plantilla',
        example: 'template_1696234567890_abc123',
        param: {
          name: 'id',
          in: 'path',
        },
      }),
    }),
  },
  responses: {
    200: {
      description: 'Plantilla encontrada exitosamente',
      content: {
        'application/json': {
          schema: TemplateResponseSchema,
        },
      },
    },
    404: {
      description: 'Plantilla no encontrada',
      content: {
        'application/json': {
          schema: TemplateErrorResponseSchema,
        },
      },
    },
  },
});

// ============================================================================
// CREAR NUEVA PLANTILLA
// ============================================================================

export const createTemplateRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['📋 Templates'],
  summary: 'Crear una nueva plantilla de extracción',
  description: `
Crea una nueva plantilla de extracción de datos para usar con correos, Excel o PDFs.

**Estructura de la configuración:**
Cada campo debe tener:
- \`descripcion\`: Qué buscar (texto claro para la IA)
- \`tipo\`: Tipo de dato (\`string\`, \`number\`, \`array\`, \`object\`, \`boolean\`)
- \`ejemplo\`: (Opcional) Ejemplo de cómo debería verse el dato

**Tipos de datos:**
- \`string\`: Texto (nombres, direcciones, emails)
- \`number\`: Números (montos, cantidades, edades)
- \`array\`: Listas (lista de beneficiarios, items)
- \`object\`: Objetos complejos (dirección con calle, ciudad, etc.)
- \`boolean\`: Verdadero/Falso (confirmado, activo)

**Caso de uso:** Crear una plantilla para extraer datos de formularios de donación que llegan por correo.

**Ejemplo completo:**
\`\`\`json
{
  "nombre": "Formulario de Donaciones",
  "descripcion": "Extrae datos de correos de donación",
  "configuracion": {
    "nombre_donante": {
      "descripcion": "Nombre completo del donante",
      "tipo": "string",
      "ejemplo": "Juan Pérez"
    },
    "monto": {
      "descripcion": "Monto donado en dólares",
      "tipo": "number",
      "ejemplo": "50"
    },
    "metodo_pago": {
      "descripcion": "Método de pago utilizado",
      "tipo": "string",
      "ejemplo": "Tarjeta de crédito"
    }
  }
}
\`\`\`
  `.trim(),
  request: {
    body: {
      content: {
        'application/json': {
          schema: CreateTemplateRequestSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Plantilla creada exitosamente',
      content: {
        'application/json': {
          schema: CreateTemplateResponseSchema,
        },
      },
    },
    400: {
      description: 'Datos inválidos o configuración incorrecta',
      content: {
        'application/json': {
          schema: TemplateValidationErrorSchema,
        },
      },
    },
    500: {
      description: 'Error interno del servidor',
      content: {
        'application/json': {
          schema: TemplateErrorResponseSchema,
        },
      },
    },
  },
});

// ============================================================================
// ACTUALIZAR PLANTILLA
// ============================================================================

export const updateTemplateRoute = createRoute({
  method: 'put',
  path: '/:id',
  tags: ['📋 Templates'],
  summary: 'Actualizar una plantilla existente',
  description: `
Actualiza una plantilla de extracción existente.

**Campos actualizables:**
- \`nombre\`: Nuevo nombre de la plantilla
- \`descripcion\`: Nueva descripción
- \`configuracion\`: Nueva configuración de campos

Todos los campos son **opcionales**. Solo se actualizarán los campos que se envíen en el request.

**Caso de uso:** Agregar nuevos campos a una plantilla existente o corregir la descripción de campos.
  `.trim(),
  request: {
    params: z.object({
      id: z.string().openapi({
        description: 'ID único de la plantilla a actualizar',
        example: 'template_1696234567890_abc123',
        param: {
          name: 'id',
          in: 'path',
        },
      }),
    }),
    body: {
      content: {
        'application/json': {
          schema: UpdateTemplateRequestSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Plantilla actualizada exitosamente',
      content: {
        'application/json': {
          schema: UpdateTemplateResponseSchema,
        },
      },
    },
    400: {
      description: 'Datos inválidos',
      content: {
        'application/json': {
          schema: TemplateValidationErrorSchema,
        },
      },
    },
    404: {
      description: 'Plantilla no encontrada',
      content: {
        'application/json': {
          schema: TemplateErrorResponseSchema,
        },
      },
    },
    500: {
      description: 'Error interno del servidor',
      content: {
        'application/json': {
          schema: TemplateErrorResponseSchema,
        },
      },
    },
  },
});

// ============================================================================
// ELIMINAR PLANTILLA
// ============================================================================

export const deleteTemplateRoute = createRoute({
  method: 'delete',
  path: '/:id',
  tags: ['📋 Templates'],
  summary: 'Eliminar una plantilla',
  description: `
Elimina permanentemente una plantilla de extracción.

⚠️ **Advertencia:** Esta acción no se puede deshacer.

**Nota:** Los filtros de correo que usan esta plantilla dejarán de funcionar correctamente después de eliminarla.

**Caso de uso:** Limpiar plantillas obsoletas o que ya no se usan.
  `.trim(),
  request: {
    params: z.object({
      id: z.string().openapi({
        description: 'ID único de la plantilla a eliminar',
        example: 'template_1696234567890_abc123',
        param: {
          name: 'id',
          in: 'path',
        },
      }),
    }),
  },
  responses: {
    200: {
      description: 'Plantilla eliminada exitosamente',
      content: {
        'application/json': {
          schema: DeleteTemplateResponseSchema,
        },
      },
    },
    404: {
      description: 'Plantilla no encontrada',
      content: {
        'application/json': {
          schema: TemplateErrorResponseSchema,
        },
      },
    },
    500: {
      description: 'Error al eliminar la plantilla',
      content: {
        'application/json': {
          schema: TemplateErrorResponseSchema,
        },
      },
    },
  },
});

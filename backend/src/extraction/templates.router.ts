import { OpenAPIHono } from '@hono/zod-openapi';
import { TemplateStorage } from "./templates.storage";
import type { ConfiguracionExtraccion } from "./extraccion";
import {
  listTemplatesRoute,
  getTemplateRoute,
  createTemplateRoute,
  updateTemplateRoute,
  deleteTemplateRoute,
} from './templates.routes';

const templatesRouter = new OpenAPIHono();

// ============================================================================
// LISTAR TODAS LAS PLANTILLAS
// ============================================================================
templatesRouter.openapi(listTemplatesRoute, (c) => {
  const templates = TemplateStorage.getAll();
  return c.json({
    success: true,
    count: templates.length,
    templates,
  });
});

// ============================================================================
// OBTENER UNA PLANTILLA POR ID
// ============================================================================
// @ts-ignore - OpenAPI response types
templatesRouter.openapi(getTemplateRoute, (c) => {
  const id = c.req.valid('param').id;
  const template = TemplateStorage.getById(id);

  if (!template) {
    return c.json(
      {
        success: false,
        error: "Plantilla no encontrada",
      },
      404
    );
  }

  return c.json({
    success: true,
    template,
  });
});

// ============================================================================
// CREAR NUEVA PLANTILLA
// ============================================================================
// @ts-ignore - OpenAPI response types
templatesRouter.openapi(createTemplateRoute, async (c) => {
  try {
    const body = c.req.valid('json');
    const { nombre, descripcion, configuracion } = body;

    // Validaciones
    if (!nombre || typeof nombre !== "string" || nombre.trim().length === 0) {
      return c.json(
        {
          success: false,
          error: "El campo 'nombre' es requerido y debe ser un string no vacío",
        },
        400
      );
    }

    if (!configuracion || typeof configuracion !== "object") {
      return c.json(
        {
          success: false,
          error: "El campo 'configuracion' es requerido y debe ser un objeto",
        },
        400
      );
    }

    // Validar estructura de configuracion
    for (const [campo, config] of Object.entries(configuracion)) {
      if (
        !config ||
        typeof config !== "object" ||
        !("descripcion" in config) ||
        !("tipo" in config)
      ) {
        return c.json(
          {
            success: false,
            error: `El campo '${campo}' en configuracion debe tener 'descripcion' y 'tipo'`,
            example: {
              [campo]: {
                descripcion: "Descripción del campo",
                tipo: "string",
                ejemplo: "Opcional",
              },
            },
          },
          400
        );
      }

      const tiposValidos = ["string", "number", "array", "object", "boolean"];
      // @ts-ignore - config type from validation
      if (!tiposValidos.includes(config.tipo)) {
        return c.json(
          {
            success: false,
            // @ts-ignore - config type from validation
            error: `El tipo '${config.tipo}' no es válido. Tipos válidos: ${tiposValidos.join(", ")}`,
          },
          400
        );
      }
    }

    const template = TemplateStorage.create(
      nombre.trim(),
      configuracion as ConfiguracionExtraccion,
      descripcion
    );

    return c.json(
      {
        success: true,
        message: "Plantilla creada exitosamente",
        template,
      },
      201
    );
  } catch (error) {
    console.error("Error creating template:", error);
    return c.json(
      {
        success: false,
        error: "Error al crear la plantilla",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      500
    );
  }
});

// ============================================================================
// ACTUALIZAR PLANTILLA
// ============================================================================
// @ts-ignore - OpenAPI response types
templatesRouter.openapi(updateTemplateRoute, async (c) => {
  try {
    const id = c.req.valid('param').id;
    const body = c.req.valid('json');
    const { nombre, descripcion, configuracion } = body;

    if (!TemplateStorage.exists(id)) {
      return c.json(
        {
          success: false,
          error: "Plantilla no encontrada",
        },
        404
      );
    }

    // Validar campos si se proporcionan
    if (nombre !== undefined && (typeof nombre !== "string" || nombre.trim().length === 0)) {
      return c.json(
        {
          success: false,
          error: "El campo 'nombre' debe ser un string no vacío",
        },
        400
      );
    }

    if (configuracion !== undefined) {
      if (typeof configuracion !== "object") {
        return c.json(
          {
            success: false,
            error: "El campo 'configuracion' debe ser un objeto",
          },
          400
        );
      }

      // Validar estructura de configuracion
      for (const [campo, config] of Object.entries(configuracion)) {
        if (
          !config ||
          typeof config !== "object" ||
          !("descripcion" in config) ||
          !("tipo" in config)
        ) {
          return c.json(
            {
              success: false,
              error: `El campo '${campo}' en configuracion debe tener 'descripcion' y 'tipo'`,
            },
            400
          );
        }

        const tiposValidos = ["string", "number", "array", "object", "boolean"];
        // @ts-ignore - config type from validation
        if (!tiposValidos.includes(config.tipo)) {
          return c.json(
            {
              success: false,
              // @ts-ignore - config type from validation
              error: `El tipo '${config.tipo}' no es válido. Tipos válidos: ${tiposValidos.join(", ")}`,
            },
            400
          );
        }
      }
    }

    const updates: {
      nombre?: string;
      descripcion?: string;
      configuracion?: ConfiguracionExtraccion;
    } = {};

    if (nombre !== undefined) updates.nombre = nombre.trim();
    if (descripcion !== undefined) updates.descripcion = descripcion;
    if (configuracion !== undefined) updates.configuracion = configuracion as ConfiguracionExtraccion;

    const updatedTemplate = TemplateStorage.update(id, updates);

    return c.json({
      success: true,
      message: "Plantilla actualizada exitosamente",
      template: updatedTemplate,
    });
  } catch (error) {
    console.error("Error updating template:", error);
    return c.json(
      {
        success: false,
        error: "Error al actualizar la plantilla",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      500
    );
  }
});

// ============================================================================
// ELIMINAR PLANTILLA
// ============================================================================
// @ts-ignore - OpenAPI response types
templatesRouter.openapi(deleteTemplateRoute, (c) => {
  const id = c.req.valid('param').id;

  if (!TemplateStorage.exists(id)) {
    return c.json(
      {
        success: false,
        error: "Plantilla no encontrada",
      },
      404
    );
  }

  const deleted = TemplateStorage.delete(id);

  if (deleted) {
    return c.json({
      success: true,
      message: "Plantilla eliminada exitosamente",
    });
  } else {
    return c.json(
      {
        success: false,
        error: "Error al eliminar la plantilla",
      },
      500
    );
  }
});

export { templatesRouter };

import { Hono } from "hono";
import { TemplateStorage } from "./templates.storage";
import type { ConfiguracionExtraccion } from "./extraccion";

const templatesRouter = new Hono();

// Listar todas las plantillas
templatesRouter.get("/", (c) => {
  const templates = TemplateStorage.getAll();
  return c.json({
    success: true,
    count: templates.length,
    templates,
  });
});

// Obtener una plantilla por ID
templatesRouter.get("/:id", (c) => {
  const id = c.req.param("id");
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

// Crear nueva plantilla
templatesRouter.post("/", async (c) => {
  try {
    const body = await c.req.json();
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
      if (!tiposValidos.includes(config.tipo)) {
        return c.json(
          {
            success: false,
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

// Actualizar plantilla
templatesRouter.put("/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const body = await c.req.json();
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
        if (!tiposValidos.includes(config.tipo)) {
          return c.json(
            {
              success: false,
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

// Eliminar plantilla
templatesRouter.delete("/:id", (c) => {
  const id = c.req.param("id");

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

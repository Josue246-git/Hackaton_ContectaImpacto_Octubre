import type { ConfiguracionExtraccion } from "./extraccion";

export interface ExtractionTemplate {
  id: string;
  nombre: string;
  descripcion?: string;
  configuracion: ConfiguracionExtraccion;
  createdAt: string;
  updatedAt: string;
}

// Almacenamiento en memoria (puedes cambiarlo a base de datos después)
const templates: Map<string, ExtractionTemplate> = new Map();

// Función para generar IDs únicos
function generateId(): string {
  return `template_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export const TemplateStorage = {
  // Crear una nueva plantilla
  create(nombre: string, configuracion: ConfiguracionExtraccion, descripcion?: string): ExtractionTemplate {
    const id = generateId();
    const now = new Date().toISOString();

    const template: ExtractionTemplate = {
      id,
      nombre,
      descripcion,
      configuracion,
      createdAt: now,
      updatedAt: now,
    };

    templates.set(id, template);
    return template;
  },

  // Obtener todas las plantillas
  getAll(): ExtractionTemplate[] {
    return Array.from(templates.values());
  },

  // Obtener una plantilla por ID
  getById(id: string): ExtractionTemplate | undefined {
    return templates.get(id);
  },

  // Actualizar una plantilla
  update(
    id: string,
    updates: {
      nombre?: string;
      descripcion?: string;
      configuracion?: ConfiguracionExtraccion;
    }
  ): ExtractionTemplate | undefined {
    const template = templates.get(id);
    if (!template) {
      return undefined;
    }

    const updatedTemplate: ExtractionTemplate = {
      ...template,
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    templates.set(id, updatedTemplate);
    return updatedTemplate;
  },

  // Eliminar una plantilla
  delete(id: string): boolean {
    return templates.delete(id);
  },

  // Verificar si existe una plantilla
  exists(id: string): boolean {
    return templates.has(id);
  },
};

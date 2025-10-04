import { apiClient } from '../client';
import type {
  TemplatesListResponse,
  TemplateResponse,
  CreateTemplateRequest,
  CreateTemplateResponse,
  UpdateTemplateRequest,
  UpdateTemplateResponse,
  DeleteTemplateResponse,
} from '../types/api.types';

export const templatesApi = {
  // Listar todas las plantillas
  listTemplates: async () => {
    const response = await apiClient.get<TemplatesListResponse>('/templates');
    return response.data;
  },

  // Obtener una plantilla específica
  getTemplate: async (id: string) => {
    const response = await apiClient.get<TemplateResponse>(`/templates/${id}`);
    return response.data;
  },

  // Crear nueva plantilla
  createTemplate: async (data: CreateTemplateRequest) => {
    const response = await apiClient.post<CreateTemplateResponse>('/templates', data);
    return response.data;
  },

  // Actualizar plantilla
  updateTemplate: async (id: string, data: UpdateTemplateRequest) => {
    const response = await apiClient.put<UpdateTemplateResponse>(`/templates/${id}`, data);
    return response.data;
  },

  // Eliminar plantilla
  deleteTemplate: async (id: string) => {
    const response = await apiClient.delete<DeleteTemplateResponse>(`/templates/${id}`);
    return response.data;
  },
};

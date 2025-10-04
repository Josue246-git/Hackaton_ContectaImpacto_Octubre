import { apiClient } from '../client';
import type {
  ExcelProcessSuccessResponse,
  SetExcelDefaultTemplateRequest,
  ExcelDefaultTemplateResponse,
  ExcelGetDefaultTemplateResponse,
} from '../types/api.types';

export const excelApi = {
  // Procesar archivo Excel
  processExcel: async (file: File, templateId?: string) => {
    const formData = new FormData();
    formData.append('file', file);
    if (templateId) {
      formData.append('templateId', templateId);
    }

    const response = await apiClient.post<ExcelProcessSuccessResponse>('/excel', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Configurar plantilla por defecto
  setDefaultTemplate: async (data: SetExcelDefaultTemplateRequest) => {
    const response = await apiClient.post<ExcelDefaultTemplateResponse>('/excel/default-template', data);
    return response.data;
  },

  // Obtener plantilla por defecto
  getDefaultTemplate: async () => {
    const response = await apiClient.get<ExcelGetDefaultTemplateResponse>('/excel/default-template');
    return response.data;
  },
};

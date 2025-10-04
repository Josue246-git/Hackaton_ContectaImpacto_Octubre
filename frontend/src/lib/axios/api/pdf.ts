import { apiClient } from '../client';
import type {
  PDFProcessSuccessResponse,
  SetPDFDefaultTemplateRequest,
  PDFDefaultTemplateResponse,
  PDFGetDefaultTemplateResponse,
} from '../types/api.types';

export const pdfApi = {
  // Procesar archivo PDF
  processPDF: async (file: File, templateId?: string) => {
    const formData = new FormData();
    formData.append('file', file);
    if (templateId) {
      formData.append('templateId', templateId);
    }

    const response = await apiClient.post<PDFProcessSuccessResponse>('/pdf', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Configurar plantilla por defecto
  setDefaultTemplate: async (data: SetPDFDefaultTemplateRequest) => {
    const response = await apiClient.post<PDFDefaultTemplateResponse>('/pdf/default-template', data);
    return response.data;
  },

  // Obtener plantilla por defecto
  getDefaultTemplate: async () => {
    const response = await apiClient.get<PDFGetDefaultTemplateResponse>('/pdf/default-template');
    return response.data;
  },
};

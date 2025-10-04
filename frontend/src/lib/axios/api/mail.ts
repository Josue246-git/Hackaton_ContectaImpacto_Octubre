import { apiClient } from '../client';
import type {
  SendMailRequest,
  SendMailResponse,
  LoginResponse,
  SetWebhookRequest,
  SetWebhookResponse,
  WebhookConfigResponse,
  MailFiltersResponse,
  AddMailFilterRequest,
  UpdateMailFilterRequest,
  MailFilterSuccessResponse,
  DeleteMailFilterResponse,
  SetDefaultTemplateRequest,
  SetDefaultTemplateResponse,
  GetDefaultTemplateResponse,
} from '../types/api.types';

export const mailApi = {
  // Enviar correo
  sendMail: async (data: SendMailRequest) => {
    const response = await apiClient.post<SendMailResponse>('/mail/send', data);
    return response.data;
  },

  // Filtros de correo
  getMailFilters: async () => {
    const response = await apiClient.get<MailFiltersResponse>('/mail/filters');
    return response.data;
  },

  addMailFilter: async (data: AddMailFilterRequest) => {
    const response = await apiClient.post<MailFilterSuccessResponse>('/mail/filters', data);
    return response.data;
  },

  updateMailFilter: async (id: string, data: UpdateMailFilterRequest) => {
    const response = await apiClient.put<MailFilterSuccessResponse>(`/mail/filters/${id}`, data);
    return response.data;
  },

  deleteMailFilter: async (id: string) => {
    const response = await apiClient.delete<DeleteMailFilterResponse>(`/mail/filters/${id}`);
    return response.data;
  },

  // Plantilla por defecto
  setDefaultTemplate: async (data: SetDefaultTemplateRequest) => {
    const response = await apiClient.post<SetDefaultTemplateResponse>('/mail/default-template', data);
    return response.data;
  },

  getDefaultTemplate: async () => {
    const response = await apiClient.get<GetDefaultTemplateResponse>('/mail/default-template');
    return response.data;
  },
};

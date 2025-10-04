// ============================================================================
// MAIL TYPES
// ============================================================================

export interface SendMailRequest {
  to: string;
  subject: string;
  body: string;
  html?: string;
}

export interface SendMailResponse {
  message: string;
}

export interface LoginResponse {
  authUrl: string;
}

export interface SetWebhookRequest {
  url: string;
}

export interface SetWebhookResponse {
  message: string;
}

export interface WebhookConfigResponse {
  url: string | null;
  configured: boolean;
}

export interface MailFilter {
  email: string;
  templateId?: string;
}

export type MailFiltersResponse = MailFilter[];

export interface AddMailFilterRequest {
  email: string;
  templateId?: string;
}

export interface UpdateMailFilterRequest {
  templateId?: string;
}

export interface MailFilterSuccessResponse {
  message: string;
  email: string;
  templateId?: string;
}

export interface DeleteMailFilterResponse {
  message: string;
}

export interface SetDefaultTemplateRequest {
  templateId: string;
}

export interface SetDefaultTemplateResponse {
  message: string;
  templateId: string;
  templateName: string;
}

export interface GetDefaultTemplateResponse {
  success: true;
  templateId: string | null;
  template: Template | null;
}

// ============================================================================
// TEMPLATES TYPES
// ============================================================================

export type FieldType = 'string' | 'number' | 'array' | 'object' | 'boolean';

export interface CampoConfig {
  descripcion: string;
  tipo: FieldType;
  ejemplo?: string;
}

export type ConfiguracionExtraccion = Record<string, CampoConfig>;

export interface Template {
  id: string;
  nombre: string;
  descripcion?: string;
  configuracion: ConfiguracionExtraccion;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTemplateRequest {
  nombre: string;
  descripcion?: string;
  configuracion: ConfiguracionExtraccion;
}

export interface UpdateTemplateRequest {
  nombre?: string;
  descripcion?: string;
  configuracion?: ConfiguracionExtraccion;
}

export interface TemplateResponse {
  success: true;
  template: Template;
}

export interface TemplatesListResponse {
  success: true;
  count: number;
  templates: Template[];
}

export interface CreateTemplateResponse {
  success: true;
  message: string;
  template: Template;
}

export interface UpdateTemplateResponse {
  success: true;
  message: string;
  template: Template;
}

export interface DeleteTemplateResponse {
  success: true;
  message: string;
}

// ============================================================================
// PDF TYPES
// ============================================================================

export interface ProcessPDFRequest {
  file: File;
  templateId?: string;
}

export interface PDFProcessSuccessResponse {
  success: true;
  fileName: string;
  extractedData: Record<string, any>;
  templateUsed?: {
    source: 'specific' | 'direct' | 'default';
    templateId?: string;
    templateName?: string;
  };
}

export interface SetPDFDefaultTemplateRequest {
  templateId: string;
}

export interface PDFDefaultTemplateResponse {
  success: true;
  message: string;
  templateId: string;
  templateName: string;
}

export interface PDFGetDefaultTemplateResponse {
  success: true;
  templateId: string | null;
  template: Template | null;
}

// ============================================================================
// EXCEL TYPES
// ============================================================================

export interface ProcessExcelRequest {
  file: File;
  templateId?: string;
}

export interface ExcelProcessSuccessResponse {
  success: true;
  fileName: string;
  markdown: string;
  extractedData?: Record<string, any>;
  templateUsed?: {
    source: 'specific' | 'direct' | 'default';
    templateId?: string;
    templateName?: string;
  };
}

export interface SetExcelDefaultTemplateRequest {
  templateId: string;
}

export interface ExcelDefaultTemplateResponse {
  success: true;
  message: string;
  templateId: string;
  templateName: string;
}

export interface ExcelGetDefaultTemplateResponse {
  success: true;
  templateId: string | null;
  template: Template | null;
}

// ============================================================================
// ERROR TYPES
// ============================================================================

export interface ErrorResponse {
  success?: false;
  error: string;
  errorCode?: string;
  hint?: string;
  details?: any;
}

export interface TemplateErrorResponse {
  success: false;
  error: string;
  details?: string;
  example?: Record<string, any>;
}

export interface TemplateValidationError {
  success: false;
  error: string;
  example?: Record<string, any>;
}

// ============================================================================
// GENERIC TYPES
// ============================================================================

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

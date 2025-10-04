import { z } from '@hono/zod-openapi';

// OAuth Tokens
export const OAuthTokensSchema = z.object({
  access_token: z.string().optional().openapi({ example: 'ya29.a0AfH6SMBx...' }),
  refresh_token: z.string().optional().openapi({ example: '1//0gHh...' }),
  scope: z.string().optional().openapi({ example: 'https://www.googleapis.com/auth/gmail.modify' }),
  token_type: z.string().optional().openapi({ example: 'Bearer' }),
  expiry_date: z.number().optional().openapi({ example: 1704067200000 }),
}).openapi('OAuthTokens');

export type OAuthTokens = z.infer<typeof OAuthTokensSchema>;

// OAuth Credentials
export const OAuthCredentialsSchema = z.object({
  web: z.object({
    client_id: z.string().openapi({ example: '123456789.apps.googleusercontent.com' }),
    client_secret: z.string().openapi({ example: 'GOCSPX-...' }),
    redirect_uris: z.array(z.string()).openapi({ example: ['http://localhost:3223/mail/oauth2callback'] }),
  }),
}).openapi('OAuthCredentials');

export type OAuthCredentials = z.infer<typeof OAuthCredentialsSchema>;

// Watch State
export const WatchStateSchema = z.object({
  expiration: z.string().nullable().openapi({ example: '1704067200000' }),
}).openapi('WatchState');

export type WatchState = z.infer<typeof WatchStateSchema>;

// Gmail Watch Response
export const GmailWatchResponseSchema = z.object({
  historyId: z.string().optional().openapi({ example: '123456' }),
  expiration: z.string().optional().openapi({ example: '1704067200000' }),
}).openapi('GmailWatchResponse');

export type GmailWatchResponse = z.infer<typeof GmailWatchResponseSchema>;

// Email
export const EmailSchema = z.object({
  from: z.string().optional().openapi({ example: 'John Doe <john@example.com>' }),
  subject: z.string().optional().openapi({ example: 'Hello World' }),
  date: z.string().optional().openapi({ example: 'Mon, 1 Jan 2024 12:00:00 +0000' }),
  id: z.string().openapi({ example: '18c1f2a3b4d5e6f7' }),
}).openapi('Email');

export type Email = z.infer<typeof EmailSchema>;

// Gmail Label
export const GmailLabelSchema = z.object({
  id: z.string().optional().openapi({ example: 'Label_1' }),
  name: z.string().optional().openapi({ example: 'Important' }),
  messageListVisibility: z.string().optional().openapi({ example: 'show' }),
  labelListVisibility: z.string().optional().openapi({ example: 'labelShow' }),
  type: z.string().optional().openapi({ example: 'user' }),
  messagesTotal: z.number().optional().openapi({ example: 42 }),
  messagesUnread: z.number().optional().openapi({ example: 5 }),
  threadsTotal: z.number().optional().openapi({ example: 30 }),
  threadsUnread: z.number().optional().openapi({ example: 3 }),
}).openapi('GmailLabel');

export type GmailLabel = z.infer<typeof GmailLabelSchema>;

// Request Schemas
export const SendMailRequestSchema = z.object({
  to: z.string().email('Debe ser un email válido').openapi({ 
    description: 'Dirección de email del destinatario',
    example: 'recipient@example.com' 
  }),
  subject: z.string().min(1, 'El asunto es obligatorio').openapi({ 
    description: 'Asunto del correo electrónico',
    example: 'Informe de Impacto Social - Enero 2024' 
  }),
  body: z.string().min(1, 'El cuerpo es obligatorio').openapi({ 
    description: 'Contenido del correo en texto plano',
    example: 'Hola, adjunto el informe de impacto social del mes.' 
  }),
  html: z.string().optional().openapi({ 
    description: 'Contenido del correo en formato HTML (opcional)',
    example: '<h1>Informe</h1><p>Adjunto el informe de impacto social.</p>' 
  }),
}).openapi('SendMailRequest', {
  description: 'Solicitud para enviar un correo electrónico a través de Gmail'
});

export type SendMailRequest = z.infer<typeof SendMailRequestSchema>;

export const AddMailFilterRequestSchema = z.object({
  email: z.string().min(1, 'El email es obligatorio').openapi({ 
    description: 'Email del remitente a filtrar',
    example: 'ong@example.com' 
  }),
}).openapi('AddMailFilterRequest', {
  description: 'Solicitud para agregar un filtro de correo simple (sin plantilla)'
});

export type AddMailFilterRequest = z.infer<typeof AddMailFilterRequestSchema>;

export const SetWebhookRequestSchema = z.object({
  url: z.string().url('Debe ser una URL válida').openapi({ 
    description: 'URL donde se reenviarán los correos filtrados',
    example: 'https://api.tuapp.com/webhooks/gmail' 
  }),
}).openapi('SetWebhookRequest', {
  description: 'Configuración del webhook personalizado para recibir correos filtrados'
});

export type SetWebhookRequest = z.infer<typeof SetWebhookRequestSchema>;

export const OAuth2CallbackQuerySchema = z.object({
  code: z.string().min(1, 'El código de autorización es obligatorio').openapi({ example: '4/0AY0e-...' }),
}).openapi('OAuth2CallbackQuery');

export type OAuth2CallbackQuery = z.infer<typeof OAuth2CallbackQuerySchema>;

// Webhook notification from Gmail/Pub/Sub
export const GmailWebhookNotificationSchema = z.object({
  message: z.object({
    data: z.string().openapi({ example: 'eyJlbWFpbEFkZHJlc3MiOiJ1c2VyQGV4YW1wbGUuY29tIiwiaGlzdG9yeUlkIjoiMTIzNDU2In0=' }),
    messageId: z.string().optional().openapi({ example: '1234567890' }),
    publishTime: z.string().optional().openapi({ example: '2024-01-01T12:00:00Z' }),
  }),
  subscription: z.string().optional().openapi({ example: 'projects/myproject/subscriptions/mysub' }),
}).openapi('GmailWebhookNotification');

export type GmailWebhookNotification = z.infer<typeof GmailWebhookNotificationSchema>;

export const GmailWebhookDataSchema = z.object({
  emailAddress: z.string().optional().openapi({ example: 'user@example.com' }),
  historyId: z.union([z.string(), z.number()]).transform(val => String(val)).openapi({ example: '123456' }),
}).openapi('GmailWebhookData');

export type GmailWebhookData = z.infer<typeof GmailWebhookDataSchema>;

// Custom webhook payload (what we send to the user's webhook)
export const CustomWebhookPayloadSchema = z.object({
  from: z.string().openapi({ 
    description: 'Email del remitente del correo',
    example: 'reportes@ong.org' 
  }),
  subject: z.string().optional().openapi({ 
    description: 'Asunto del correo',
    example: 'Informe Mensual - Enero 2024' 
  }),
  body: z.string().nullable().openapi({ 
    description: 'Contenido completo del correo',
    example: 'Hola, adjunto el informe mensual con los indicadores de impacto social...' 
  }),
  extractedData: z.record(z.string(), z.any()).nullable(),
}).openapi('CustomWebhookPayload', {
  description: 'Payload que se envía al webhook personalizado cuando se recibe un correo filtrado. El campo extractedData contiene los datos estructurados extraídos del correo usando la plantilla configurada.',
  example: {
    from: 'reportes@ong.org',
    subject: 'Informe Mensual - Enero 2024',
    body: 'Contenido del correo...',
    extractedData: {
      nombreProyecto: 'Educación Rural',
      beneficiarios: 150,
      presupuesto: 50000,
      indicadores: ['asistencia', 'graduación', 'satisfacción']
    }
  }
});

export type CustomWebhookPayload = z.infer<typeof CustomWebhookPayloadSchema>;

// Response Schemas
export const LoginResponseSchema = z.object({
  authUrl: z.string().url().openapi({ example: 'https://accounts.google.com/o/oauth2/v2/auth?...' }),
}).openapi('LoginResponse');

export type LoginResponse = z.infer<typeof LoginResponseSchema>;

export const SendMailResponseSchema = z.object({
  message: z.string().openapi({
    description: 'Mensaje de confirmación',
    example: 'Correo enviado'
  }),
}).openapi('SendMailResponse', {
  description: 'Respuesta exitosa al enviar un correo'
});

export type SendMailResponse = z.infer<typeof SendMailResponseSchema>;

export const SetWebhookResponseSchema = z.object({
  message: z.string().openapi({
    description: 'Mensaje de confirmación',
    example: 'URL guardada correctamente'
  }),
}).openapi('SetWebhookResponse', {
  description: 'Respuesta exitosa al configurar el webhook'
});

export type SetWebhookResponse = z.infer<typeof SetWebhookResponseSchema>;

export const MailFilterSuccessResponseSchema = z.object({
  message: z.string().openapi({
    description: 'Mensaje de éxito de la operación',
    example: 'Filtro de correo creado'
  }),
  email: z.string().openapi({
    description: 'Email del filtro',
    example: 'reportes@ong.org'
  }),
  templateId: z.string().optional().openapi({
    description: 'ID de la plantilla asociada (si se proporcionó)',
    example: 'template_1234567890_abc123def'
  }),
}).openapi('MailFilterSuccessResponse', {
  description: 'Respuesta exitosa al crear o actualizar un filtro de correo'
});

export type MailFilterSuccessResponse = z.infer<typeof MailFilterSuccessResponseSchema>;

export const DeleteMailFilterResponseSchema = z.object({
  message: z.string().openapi({
    description: 'Mensaje de confirmación',
    example: 'Filtro reportes@ong.org eliminado'
  }),
}).openapi('DeleteMailFilterResponse', {
  description: 'Respuesta exitosa al eliminar un filtro'
});

export type DeleteMailFilterResponse = z.infer<typeof DeleteMailFilterResponseSchema>;

export const SetDefaultTemplateResponseSchema = z.object({
  message: z.string().openapi({
    description: 'Mensaje de confirmación',
    example: 'Plantilla por defecto configurada'
  }),
  templateId: z.string().openapi({
    description: 'ID de la plantilla configurada',
    example: 'template_1234567890_abc123def'
  }),
  templateName: z.string().openapi({
    description: 'Nombre de la plantilla configurada',
    example: 'Plantilla Informes ONG'
  }),
}).openapi('SetDefaultTemplateResponse', {
  description: 'Respuesta exitosa al configurar la plantilla por defecto'
});

export type SetDefaultTemplateResponse = z.infer<typeof SetDefaultTemplateResponseSchema>;

export const GenericSuccessResponseSchema = z.object({
  message: z.string().openapi({
    description: 'Mensaje de éxito de la operación',
    example: 'Operación exitosa'
  }),
  email: z.string().optional().openapi({
    description: 'Email relacionado (cuando aplique)',
    example: 'filter@example.com'
  }),
  templateId: z.string().optional().openapi({
    description: 'ID de plantilla relacionado (cuando aplique)',
    example: 'template_1234567890_abc123def'
  }),
  templateName: z.string().optional().openapi({
    description: 'Nombre de plantilla relacionado (cuando aplique)',
    example: 'Plantilla Informes ONG'
  }),
}).openapi('GenericSuccessResponse', {
  description: 'Respuesta exitosa genérica de la API'
});

export type GenericSuccessResponse = z.infer<typeof GenericSuccessResponseSchema>;

export const ErrorResponseSchema = z.object({
  error: z.string().openapi({ 
    description: 'Mensaje de error descriptivo',
    example: 'Error al procesar la solicitud' 
  }),
  errorCode: z.string().optional().openapi({ 
    description: 'Código de error (cuando aplique)',
    example: 'TOKEN_EXPIRED' 
  }),
  details: z.any().optional().openapi({ 
    description: 'Detalles adicionales del error',
    example: [] 
  }),
}).openapi('ErrorResponse', {
  description: 'Respuesta de error estándar de la API'
});

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>;

// Webhook Configuration Response
export const WebhookConfigResponseSchema = z.object({
  url: z.string().nullable().openapi({
    description: 'URL del webhook personalizado configurado',
    example: 'https://api.tuapp.com/webhooks/gmail'
  }),
  configured: z.boolean().openapi({
    description: 'Indica si hay un webhook configurado',
    example: true
  }),
}).openapi('WebhookConfigResponse', {
  description: 'Configuración actual del webhook personalizado'
});

export type WebhookConfigResponse = z.infer<typeof WebhookConfigResponseSchema>;

// Mail Filter
export const MailFilterSchema = z.object({
  email: z.string().openapi({ 
    description: 'Email del remitente filtrado',
    example: 'reportes@ong.org' 
  }),
  templateId: z.string().optional().openapi({ 
    description: 'ID de la plantilla de extracción asociada (opcional)',
    example: 'template_1234567890_abc123def' 
  }),
}).openapi('MailFilter', {
  description: 'Configuración de un filtro de correo con su plantilla asociada'
});

export type MailFilter = z.infer<typeof MailFilterSchema>;

export const MailFiltersResponseSchema = z.array(MailFilterSchema).openapi('MailFiltersResponse', {
  description: 'Lista de filtros de correo configurados',
  example: [
    { email: 'reportes@ong.org', templateId: 'template_123' },
    { email: 'informes@fundacion.org' },
    { email: 'impacto@asociacion.org', templateId: 'template_456' }
  ]
});

export type MailFiltersResponse = z.infer<typeof MailFiltersResponseSchema>;

// Updated AddMailFilterRequest to include optional templateId
export const AddMailFilterWithTemplateRequestSchema = z.object({
  email: z.string().min(1, 'El email es obligatorio').openapi({ 
    description: 'Email del remitente cuyos correos serán procesados',
    example: 'informes@ong.org' 
  }),
  templateId: z.string().optional().openapi({ 
    description: 'ID de la plantilla de extracción a usar (opcional). Si no se proporciona, se usa la plantilla por defecto si existe.',
    example: 'template_1234567890_abc123def' 
  }),
}).openapi('AddMailFilterWithTemplateRequest', {
  description: 'Solicitud para agregar un filtro de correo con plantilla de extracción opcional'
});

export type AddMailFilterWithTemplateRequest = z.infer<typeof AddMailFilterWithTemplateRequestSchema>;

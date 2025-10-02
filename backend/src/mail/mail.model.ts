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
    redirect_uris: z.array(z.string()).openapi({ example: ['http://localhost:3000/mail/oauth2callback'] }),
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
  to: z.string().email('Debe ser un email válido').openapi({ example: 'recipient@example.com' }),
  subject: z.string().min(1, 'El asunto es obligatorio').openapi({ example: 'Hello from API' }),
  body: z.string().min(1, 'El cuerpo es obligatorio').openapi({ example: 'This is the email body' }),
  html: z.string().optional().openapi({ example: '<h1>Hello</h1><p>This is HTML email</p>' }),
}).openapi('SendMailRequest');

export type SendMailRequest = z.infer<typeof SendMailRequestSchema>;

export const AddMailFilterRequestSchema = z.object({
  email: z.string().min(1, 'El email es obligatorio').openapi({ example: 'filter@example.com' }),
}).openapi('AddMailFilterRequest');

export type AddMailFilterRequest = z.infer<typeof AddMailFilterRequestSchema>;

export const SetWebhookRequestSchema = z.object({
  url: z.string().url('Debe ser una URL válida').openapi({ example: 'https://example.com/webhook' }),
}).openapi('SetWebhookRequest');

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
  from: z.string().openapi({ example: 'sender@example.com' }),
  subject: z.string().optional().openapi({ example: 'Email Subject' }),
  body: z.string().nullable().openapi({ example: 'Email body content' }),
  extractedData: z.record(z.any()).nullable().openapi({
    example: { nombre: 'Juan Pérez', edad: 30, email: 'juan@example.com' }
  }),
}).openapi('CustomWebhookPayload');

export type CustomWebhookPayload = z.infer<typeof CustomWebhookPayloadSchema>;

// Response Schemas
export const LoginResponseSchema = z.object({
  authUrl: z.string().url().openapi({ example: 'https://accounts.google.com/o/oauth2/v2/auth?...' }),
}).openapi('LoginResponse');

export type LoginResponse = z.infer<typeof LoginResponseSchema>;

export const GenericSuccessResponseSchema = z.object({
  message: z.string().openapi({ example: 'Operación exitosa' }),
}).openapi('GenericSuccessResponse');

export type GenericSuccessResponse = z.infer<typeof GenericSuccessResponseSchema>;

export const ErrorResponseSchema = z.object({
  error: z.string().openapi({ example: 'Error al procesar la solicitud' }),
  errorCode: z.string().optional().openapi({ example: 'TOKEN_EXPIRED' }),
  details: z.any().optional().openapi({ example: [] }),
}).openapi('ErrorResponse');

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>;

// Mail Filter
export const MailFilterSchema = z.object({
  email: z.string().openapi({ example: 'filter@example.com' }),
  templateId: z.string().optional().openapi({ example: 'template_1234567890_abc123def' }),
}).openapi('MailFilter');

export type MailFilter = z.infer<typeof MailFilterSchema>;

export const MailFiltersResponseSchema = z.array(MailFilterSchema).openapi('MailFiltersResponse', {
  example: [
    { email: 'filter1@example.com', templateId: 'template_123' },
    { email: 'filter2@example.com' }
  ]
});

export type MailFiltersResponse = z.infer<typeof MailFiltersResponseSchema>;

// Updated AddMailFilterRequest to include optional templateId
export const AddMailFilterWithTemplateRequestSchema = z.object({
  email: z.string().min(1, 'El email es obligatorio').openapi({ example: 'filter@example.com' }),
  templateId: z.string().optional().openapi({ example: 'template_1234567890_abc123def' }),
}).openapi('AddMailFilterWithTemplateRequest');

export type AddMailFilterWithTemplateRequest = z.infer<typeof AddMailFilterWithTemplateRequestSchema>;

import { createRoute, z } from '@hono/zod-openapi';
import {
  LoginResponseSchema,
  ErrorResponseSchema,
  OAuth2CallbackQuerySchema,
  GenericSuccessResponseSchema,
  GmailWebhookNotificationSchema,
  SendMailRequestSchema,
  SetWebhookRequestSchema,
  MailFiltersResponseSchema,
  AddMailFilterRequestSchema,
} from './mail.model';

export const loginRoute = createRoute({
  method: 'get',
  path: '/login',
  tags: ['Mail'],
  summary: 'Iniciar autenticación OAuth2 con Gmail',
  description: 'Genera la URL de autenticación para conectar con Gmail',
  responses: {
    200: {
      description: 'URL de autenticación generada',
      content: {
        'application/json': {
          schema: LoginResponseSchema,
        },
      },
    },
  },
});

export const oauth2CallbackRoute = createRoute({
  method: 'get',
  path: '/oauth2callback',
  tags: ['Mail'],
  summary: 'Callback de OAuth2',
  description: 'Endpoint de callback para completar la autenticación OAuth2',
  request: {
    query: OAuth2CallbackQuerySchema,
  },
  responses: {
    200: {
      description: 'Autenticación completada',
      content: {
        'text/plain': {
          schema: { type: 'string' },
        },
      },
    },
    400: {
      description: 'Error en la autenticación',
      content: {
        'application/json': {
          schema: ErrorResponseSchema,
        },
      },
    },
  },
});

export const webhookRoute = createRoute({
  method: 'post',
  path: '/webhook',
  tags: ['Mail'],
  summary: 'Webhook de Gmail/Pub/Sub',
  description: 'Recibe notificaciones de nuevos emails desde Gmail via Pub/Sub',
  request: {
    body: {
      content: {
        'application/json': {
          schema: GmailWebhookNotificationSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Webhook procesado correctamente',
      content: {
        'text/plain': {
          schema: { type: 'string' },
        },
      },
    },
    400: {
      description: 'Datos del webhook inválidos',
      content: {
        'application/json': {
          schema: ErrorResponseSchema,
        },
      },
    },
  },
});

export const sendMailRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['Mail'],
  summary: 'Enviar correo electrónico',
  description: 'Envía un correo electrónico a través de Gmail',
  request: {
    body: {
      content: {
        'application/json': {
          schema: SendMailRequestSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Correo enviado correctamente',
      content: {
        'application/json': {
          schema: GenericSuccessResponseSchema,
        },
      },
    },
    400: {
      description: 'Datos inválidos o error al enviar',
      content: {
        'application/json': {
          schema: ErrorResponseSchema,
        },
      },
    },
  },
});

export const setCustomWebhookRoute = createRoute({
  method: 'post',
  path: '/custom-webhook',
  tags: ['Mail'],
  summary: 'Configurar webhook personalizado',
  description: 'Configura la URL del webhook donde se reenviarán los correos filtrados',
  request: {
    body: {
      content: {
        'application/json': {
          schema: SetWebhookRequestSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Webhook configurado correctamente',
      content: {
        'application/json': {
          schema: GenericSuccessResponseSchema,
        },
      },
    },
    400: {
      description: 'URL inválida',
      content: {
        'application/json': {
          schema: ErrorResponseSchema,
        },
      },
    },
  },
});

export const getMailFiltersRoute = createRoute({
  method: 'get',
  path: '/filters',
  tags: ['Mail Filters'],
  summary: 'Obtener filtros de correo',
  description: 'Obtiene la lista de filtros de correo configurados',
  responses: {
    200: {
      description: 'Lista de filtros',
      content: {
        'application/json': {
          schema: MailFiltersResponseSchema,
        },
      },
    },
  },
});

export const addMailFilterRoute = createRoute({
  method: 'post',
  path: '/filters',
  tags: ['Mail Filters'],
  summary: 'Agregar filtro de correo',
  description: 'Agrega un nuevo filtro para procesar correos de un remitente específico',
  request: {
    body: {
      content: {
        'application/json': {
          schema: AddMailFilterRequestSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Filtro creado correctamente',
      content: {
        'application/json': {
          schema: GenericSuccessResponseSchema,
        },
      },
    },
    400: {
      description: 'Datos inválidos',
      content: {
        'application/json': {
          schema: ErrorResponseSchema,
        },
      },
    },
  },
});

export const deleteMailFilterRoute = createRoute({
  method: 'delete',
  path: '/filters/{id}',
  tags: ['Mail Filters'],
  summary: 'Eliminar filtro de correo',
  description: 'Elimina un filtro de correo existente',
  request: {
    params: z.object({
      id: z.string().openapi({ param: { name: 'id', in: 'path' }, example: 'filter@example.com' }),
    }),
  },
  responses: {
    200: {
      description: 'Filtro eliminado correctamente',
      content: {
        'application/json': {
          schema: GenericSuccessResponseSchema,
        },
      },
    },
  },
});

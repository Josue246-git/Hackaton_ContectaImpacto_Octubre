import { OpenAPIHono } from '@hono/zod-openapi';
import {
  login,
  oauth2callback,
  webhook,
  sendMailHandler,
  setCustomWebhook,
  getMailFiltersHandler,
  addMailFilterHandler,
  deleteMailFilterHandler,
} from './mail.controller';
import {
  loginRoute,
  oauth2CallbackRoute,
  webhookRoute,
  sendMailRoute,
  setCustomWebhookRoute,
  getMailFiltersRoute,
  addMailFilterRoute,
  deleteMailFilterRoute,
} from './mail.routes';

const mailRouter = new OpenAPIHono();

// Auth routes
mailRouter.openapi(loginRoute, login);
mailRouter.openapi(oauth2CallbackRoute, oauth2callback);

// Mail operations
mailRouter.openapi(sendMailRoute, sendMailHandler);
mailRouter.openapi(webhookRoute, webhook);
mailRouter.openapi(setCustomWebhookRoute, setCustomWebhook);

// Mail filters
mailRouter.openapi(getMailFiltersRoute, getMailFiltersHandler);
mailRouter.openapi(addMailFilterRoute, addMailFilterHandler);
mailRouter.openapi(deleteMailFilterRoute, deleteMailFilterHandler);

export { mailRouter };

import { OpenAPIHono } from '@hono/zod-openapi';
import {
  login,
  oauth2callback,
  webhook,
  sendMailHandler,
  setCustomWebhook,
  getCustomWebhook,
  getMailFiltersHandler,
  addMailFilterHandler,
  updateMailFilterHandler,
  deleteMailFilterHandler,
  setDefaultTemplateHandler,
  getDefaultTemplateHandler,
} from './mail.controller';
import {
  loginRoute,
  oauth2CallbackRoute,
  webhookRoute,
  sendMailRoute,
  setCustomWebhookRoute,
  getCustomWebhookRoute,
  getMailFiltersRoute,
  addMailFilterRoute,
  updateMailFilterRoute,
  deleteMailFilterRoute,
  setDefaultTemplateRoute,
  getDefaultTemplateRoute,
} from './mail.routes';

const mailRouter = new OpenAPIHono();

// Auth routes
mailRouter.openapi(loginRoute, login);
mailRouter.openapi(oauth2CallbackRoute, oauth2callback);

// Mail operations
mailRouter.openapi(sendMailRoute, sendMailHandler);
mailRouter.openapi(webhookRoute, webhook);
mailRouter.openapi(setCustomWebhookRoute, setCustomWebhook);
mailRouter.openapi(getCustomWebhookRoute, getCustomWebhook);

// Mail filters
mailRouter.openapi(getMailFiltersRoute, getMailFiltersHandler);
mailRouter.openapi(addMailFilterRoute, addMailFilterHandler);
mailRouter.openapi(updateMailFilterRoute, updateMailFilterHandler);
mailRouter.openapi(deleteMailFilterRoute, deleteMailFilterHandler);

// Default template
mailRouter.openapi(setDefaultTemplateRoute, setDefaultTemplateHandler);
mailRouter.openapi(getDefaultTemplateRoute, getDefaultTemplateHandler);

export { mailRouter };

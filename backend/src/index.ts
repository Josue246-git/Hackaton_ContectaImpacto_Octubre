import { OpenAPIHono } from '@hono/zod-openapi';
import { swaggerUI } from '@hono/swagger-ui';
import { mailRouter } from './mail/mail.router';
import { processExcelFile } from './excel/excel';
import { excelRouter } from './excel/excel.router';
import { templatesRouter } from './extraction/templates.router';
import { pdfRouter } from './pdf/pdf.router';

const app = new OpenAPIHono();

// Health check
app.get('/', (c) => {
  return c.json({
    message: 'Gmail Integration API',
    docs: '/docs',
    openapi: '/openapi.json'
  });
});

app.route('/excel', excelRouter);
app.route('/templates', templatesRouter);
app.route('/pdf', pdfRouter);

// Mail routes
app.route('/mail', mailRouter);

// OpenAPI documentation endpoint - v3.1
app.doc31('/openapi.json', {
  openapi: '3.1.0',
  info: {
    title: 'Gmail Integration API',
    version: '1.0.0',
    description: 'API para integración con Gmail - envío de correos, webhooks y filtros',
  },
  servers: [
    {
      url: 'http://localhost:3000',
      description: 'Development server',
    },
  ],
});

// Swagger UI
app.get('/docs', swaggerUI({ url: '/openapi.json' }));

export default app;

import { OpenAPIHono } from '@hono/zod-openapi';
import { apiReference } from '@scalar/hono-api-reference';
import { cors } from 'hono/cors';
import { config } from 'dotenv';
import { mailRouter } from './mail/mail.router';
import { processExcelFile } from './excel/excel';
import { excelRouter } from './excel/excel.router';
import { templatesRouter } from './extraction/templates.router';
import { pdfRouter } from './pdf/pdf.router';

// Cargar variables de entorno
config();

const app = new OpenAPIHono();

// Configurar CORS para permitir solicitudes desde Swagger UI
app.use('*', cors({
  origin: '*', // Allow all origins for development
  credentials: true,
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization'],
}));

// Middleware de logging para debugging
app.use('*', async (c, next) => {
  console.log(`🔄 ${c.req.method} ${c.req.url}`);
  try {
    await next();
    console.log(`✅ ${c.req.method} ${c.req.url} - ${c.res.status}`);
  } catch (error) {
    console.error(`❌ ${c.req.method} ${c.req.url} - Error:`, error);
    throw error;
  }
});

// Health check
app.get('/', (c) => {
  return c.json({
    message: 'ConectaImpacto API',
    docs: '/docs',
    openapi: '/openapi.json'
  });
});

app.route('/excel', excelRouter);
app.route('/templates', templatesRouter);
app.route('/pdf', pdfRouter);

// Mail routes - prueba
app.route('/mail', mailRouter);

// Función para obtener la URL del servidor dinámicamente
const getServerUrl = (request?: Request) => {
  // 1. Si hay un dominio configurado, usarlo
  if (process.env.DOMAIN) {
    return process.env.DOMAIN.startsWith('http') 
      ? process.env.DOMAIN 
      : `http://${process.env.DOMAIN}`; // Default to HTTP, not HTTPS
  }
  
  // 2. Detectar desde la petición si está disponible
  if (request) {
    const host = request.headers.get('host');
    const forwardedProto = request.headers.get('x-forwarded-proto');
    
    // Solo usar HTTPS si está explícitamente configurado
    const isHttps = process.env.HTTPS === 'true' || forwardedProto === 'https';
    const protocol = isHttps ? 'https' : 'http'; // Default to HTTP
    
    if (host) {
      return `${protocol}://${host}`;
    }
  }
  
  // 3. Si hay un host específico configurado
  if (process.env.HOST && process.env.HOST !== '0.0.0.0') {
    const protocol = process.env.HTTPS === 'true' ? 'https' : 'http';
    return `${protocol}://${process.env.HOST}:${process.env.PORT || 3223}`;
  }
  
  // 4. Fallback a localhost
  return `http://localhost:${process.env.PORT || 3223}`;
};

// OpenAPI documentation endpoint - v3.1 con configuración dinámica
app.doc31('/openapi.json', (c) => {
  const serverUrl = getServerUrl(c.req.raw);
  
  return {
    openapi: '3.1.0',
    info: {
      title: 'ConectaImpacto API',
      version: '1.0.0',
      description: `
# 🌟 API de Procesamiento de Documentos y Gmail

API completa para ONGs e instituciones de impacto social que automatiza:
- 📧 **Gmail**: Envío de correos, webhooks y filtros inteligentes
- 📊 **Excel**: Extracción y procesamiento de datos de hojas de cálculo
- 📄 **PDF**: Análisis de documentos con IA (OpenAI Vision API)
- 📋 **Templates**: Sistema de plantillas para extracción consistente de datos

## 🚀 Características Principales

- **Autenticación OAuth2**: Integración segura con Gmail
- **Webhooks**: Notificaciones en tiempo real de emails
- **Plantillas Personalizables**: Define qué datos extraer de cada documento
- **IA**: Procesamiento inteligente con OpenAI
- **Filtros Automáticos**: Procesa correos automáticamente según criterios

## 📖 Documentación

Visita [/docs](/docs) para la documentación interactiva completa.

**🌐 Servidor actual**: ${serverUrl}
      `.trim(),
    },
    servers: [
      {
        url: serverUrl,
        description: 'Servidor actual (detectado automáticamente)',
      },
      {
        url: `http://localhost:${process.env.PORT || 3223}`,
        description: 'Servidor local (desarrollo)',
      }
    ],
    tags: [
      {
        name: '📧 Mail',
        description: 'Gestión completa de correos electrónicos con Gmail',
      },
      {
        name: '📧 Mail - Autenticación',
        description: 'Endpoints para autenticación OAuth2 con Gmail',
      },
      {
        name: '📧 Mail - Operaciones',
        description: 'Envío y gestión de correos electrónicos',
      },
      {
        name: '📧 Mail - Webhooks',
        description: 'Configuración de webhooks para notificaciones en tiempo real',
      },
      {
        name: '📧 Mail - Filtros',
        description: 'CRUD de filtros de correo personalizados',
      },
      {
        name: '📧 Mail - Configuración',
        description: 'Configuración de plantillas y ajustes',
      },
      {
        name: '📊 Excel',
        description: 'Procesamiento y extracción de datos de archivos Excel',
      },
      {
        name: '📊 Excel - Procesamiento',
        description: 'Extracción de datos de hojas de cálculo',
      },
      {
        name: '📊 Excel - Configuración',
        description: 'Gestión de plantillas por defecto',
      },
      {
        name: '📄 PDF',
        description: 'Análisis de documentos PDF con IA',
      },
      {
        name: '📄 PDF - Procesamiento',
        description: 'Extracción de información de PDFs usando OpenAI Vision API',
      },
      {
        name: '📄 PDF - Configuración',
        description: 'Gestión de plantillas por defecto para PDFs',
      },
      {
        name: '📋 Templates',
        description: 'CRUD de plantillas de extracción de datos para correos, Excel y PDFs',
      },
    ],
  };
});

// Scalar UI (interfaz moderna de documentación)
app.get('/docs', apiReference({
  spec: {
    url: '/openapi.json',
  },
  theme: 'purple',
  layout: 'modern',
}));

// Configurar puerto desde variables de entorno
const port = process.env.PORT || 3223;


export default {
  port,
  fetch: app.fetch,
};

console.log(`🚀 Servidor iniciado en http://localhost:${port}`);
console.log(`📖 Documentación: http://localhost:${port}/docs`);
console.log(`📄 OpenAPI: http://localhost:${port}/openapi.json`);

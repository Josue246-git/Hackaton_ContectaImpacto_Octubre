# Mejoras OpenAPI - Módulo Mail

## 📋 Resumen de Cambios

Se ha mejorado completamente el módulo de mail (`src/mail/`) para usar OpenAPI de manera consistente y útil. Todos los endpoints ahora están documentados con descripciones detalladas, ejemplos contextualizados y respuestas de error apropiadas.

## ✅ Cambios Realizados

### 1. **Schemas Mejorados** (`mail.model.ts`)

#### Mejoras en Schemas Existentes
- ✨ **SendMailRequestSchema**: Añadidas descripciones contextualizadas y ejemplos relacionados con impacto social
- ✨ **AddMailFilterWithTemplateRequestSchema**: Mejoradas descripciones explicando el uso opcional de plantillas
- ✨ **MailFilterSchema**: Añadido contexto sobre la asociación con plantillas
- ✨ **CustomWebhookPayloadSchema**: Ejemplos mejorados con datos de ONG reales
- ✨ **GenericSuccessResponseSchema**: Añadidos campos opcionales (email, templateId, templateName) para respuestas más informativas
- ✨ **ErrorResponseSchema**: Descripciones mejoradas para cada campo

#### Nuevos Schemas
- ✅ **WebhookConfigResponseSchema**: Para consultar la configuración actual del webhook
  ```typescript
  {
    url: string | null,
    configured: boolean
  }
  ```

### 2. **Rutas Organizadas por Tags** (`mail.routes.ts`)

#### Tags Implementados
- 🔐 **Mail - Autenticación**: Endpoints de OAuth2
- 📧 **Mail - Operaciones**: Envío de correos
- 🔗 **Mail - Webhooks**: Configuración de webhooks
- 🎯 **Mail - Filtros**: Gestión de filtros de correo
- ⚙️ **Mail - Configuración**: Configuración de plantillas

#### Endpoints con Descripciones Mejoradas

**Autenticación**
- `GET /mail/login`: Genera URL OAuth2 con descripción del flujo completo
- `GET /mail/oauth2callback`: Callback con explicación de qué sucede después

**Operaciones**
- `POST /mail`: Envío de correos con soporte HTML
  - Código 200: Correo enviado exitosamente
  - Código 400: Datos inválidos
  - Código 401: No autenticado (nuevo)

**Webhooks**
- `POST /mail/webhook`: Recibe notificaciones de Gmail/Pub/Sub
  - Descripción completa del procesamiento automático
- `POST /mail/custom-webhook`: Configura webhook personalizado
  - Explicación de qué datos se enviarán
- `GET /mail/custom-webhook`: **NUEVO** - Consulta webhook configurado
  - Retorna URL y estado de configuración

**Filtros**
- `GET /mail/filters`: Lista filtros con plantillas asociadas
- `POST /mail/filters`: Crea filtro con plantilla opcional
  - Código 404: Plantilla no encontrada con hint útil
- `PUT /mail/filters/{id}`: Actualiza plantilla de un filtro
- `DELETE /mail/filters/{id}`: Elimina filtro
  - Código 404: Filtro no encontrado (nuevo)

**Configuración**
- `POST /mail/default-template`: Configura plantilla por defecto
  - Explicación de cómo se usa para filtros sin plantilla
- `GET /mail/default-template`: Consulta plantilla por defecto
  - Puede retornar null si no está configurada

### 3. **Nuevo Endpoint** (`mail.controller.ts`)

```typescript
export async function getCustomWebhook(c: any) {
  try {
    const url = await getWebhookUrl()
    return c.json({ 
      url: url, 
      configured: url !== null 
    }, 200)
  } catch (error) {
    return c.json({ error: 'Error al obtener webhook' }, 500)
  }
}
```

### 4. **Router Actualizado** (`mail.router.ts`)

- ✅ Importado `getCustomWebhook` y `getCustomWebhookRoute`
- ✅ Registrado endpoint: `mailRouter.openapi(getCustomWebhookRoute, getCustomWebhook)`
- ✅ Todos los endpoints usan `.openapi()` de OpenAPIHono

### 5. **Limpieza de Código**

- ❌ **Eliminado**: `mailFilters.router.ts` (duplicaba funcionalidad)
- ✅ Todo consolidado en `mail.router.ts` con OpenAPI

## 📊 Endpoints Disponibles

```
GET    /mail/login              - Iniciar OAuth2
GET    /mail/oauth2callback     - Callback OAuth2
POST   /mail                    - Enviar correo
POST   /mail/webhook            - Webhook Gmail/Pub/Sub
POST   /mail/custom-webhook     - Configurar webhook personalizado
GET    /mail/custom-webhook     - Consultar webhook configurado ✨ NUEVO
GET    /mail/filters            - Listar filtros
POST   /mail/filters            - Crear filtro
PUT    /mail/filters/{id}       - Actualizar filtro
DELETE /mail/filters/{id}       - Eliminar filtro
POST   /mail/default-template   - Configurar plantilla por defecto
GET    /mail/default-template   - Consultar plantilla por defecto
```

## 🎯 Beneficios para OpenAPI

### Para Desarrolladores
1. **Documentación completa**: Todos los endpoints documentados con ejemplos contextualizados
2. **Códigos de error claros**: Respuestas 400, 401, 404 bien definidas
3. **Ejemplos útiles**: Datos relacionados con ONGs e impacto social
4. **Hints en errores**: Mensajes de error con sugerencias de uso

### Para Consumidores de la API
1. **Swagger UI actualizado**: Documentación interactiva en `/docs`
2. **Spec OpenAPI 3.1**: Disponible en `/openapi.json`
3. **Schemas reutilizables**: Fácil generación de clientes SDK
4. **Validación automática**: Zod valida requests/responses

## 🔧 Comandos Útiles

```bash
# Generar OpenAPI spec actualizado
bun run scripts/generate-openapi.ts

# Ver todos los endpoints
cat openapi.json | jq '.paths | keys'

# Ver detalles de un endpoint
cat openapi.json | jq '.paths."/mail/filters"'

# Ver schemas
cat openapi.json | jq '.components.schemas | keys'
```

## 📝 Patrón a Seguir para Otros Módulos

### 1. Definir Schemas (`*.model.ts`)
```typescript
export const MyRequestSchema = z.object({
  field: z.string().openapi({ 
    description: 'Descripción clara del campo',
    example: 'ejemplo-contextualizado' 
  }),
}).openapi('MyRequest', {
  description: 'Descripción general del schema'
});
```

### 2. Crear Routes (`*.routes.ts`)
```typescript
export const myRoute = createRoute({
  method: 'post',
  path: '/my-endpoint',
  tags: ['Categoría Clara'],
  summary: 'Resumen corto',
  description: 'Descripción detallada del endpoint y qué hace',
  request: {
    body: {
      content: {
        'application/json': {
          schema: MyRequestSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Qué significa el éxito',
      content: {
        'application/json': {
          schema: SuccessSchema,
        },
      },
    },
    400: {
      description: 'Cuándo ocurre este error',
      content: {
        'application/json': {
          schema: ErrorResponseSchema,
        },
      },
    },
  },
});
```

### 3. Implementar Controller (`*.controller.ts`)
```typescript
export async function myHandler(c: any) {
  try {
    const data = c.req.valid('json')
    // ... lógica
    return c.json({ message: 'Success', ...extraFields }, 200)
  } catch (error) {
    return c.json({ error: 'Mensaje descriptivo' }, 400)
  }
}
```

### 4. Registrar en Router (`*.router.ts`)
```typescript
import { OpenAPIHono } from '@hono/zod-openapi';

const myRouter = new OpenAPIHono();
myRouter.openapi(myRoute, myHandler);

export { myRouter };
```

## 🎨 Mejoras de UX en OpenAPI

### Descripciones Contextualizadas
- ❌ Antes: "Agregar filtro"
- ✅ Ahora: "Agrega un nuevo filtro para procesar correos de un remitente específico. Opcionalmente se puede asociar una plantilla de extracción..."

### Ejemplos Realistas
- ❌ Antes: `"email": "test@example.com"`
- ✅ Ahora: `"email": "reportes@ong.org"`

### Respuestas de Error Útiles
- ❌ Antes: Solo código 400
- ✅ Ahora: 400 (datos inválidos), 401 (no autenticado), 404 (recurso no encontrado) con hints

### Tags Organizados
- ❌ Antes: Todo bajo "Mail"
- ✅ Ahora: 
  - Mail - Autenticación
  - Mail - Operaciones
  - Mail - Webhooks
  - Mail - Filtros
  - Mail - Configuración

## 🚀 Testing

### Verificar en Swagger UI
1. Iniciar servidor: `bun run src/index.ts`
2. Abrir: http://localhost:3000/docs
3. Verificar que todos los endpoints tienen:
   - ✅ Descripciones claras
   - ✅ Ejemplos útiles
   - ✅ Códigos de respuesta apropiados
   - ✅ Tags organizados

### Probar Endpoints
```http
# Ver webhook configurado (nuevo endpoint)
GET http://localhost:3000/mail/custom-webhook

# Configurar webhook
POST http://localhost:3000/mail/custom-webhook
Content-Type: application/json

{
  "url": "https://api.tuapp.com/webhooks/gmail"
}
```

## 📚 Documentación Relacionada

- OpenAPI Spec: `/openapi.json`
- Swagger UI: `/docs`
- Hono Docs: `DOCS/hono.md`
- Mail Module: `src/mail/`

---

**Fecha**: 2 de octubre de 2025  
**Versión API**: 1.0.0  
**OpenAPI**: 3.1.0

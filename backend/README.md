# 🌟 ConectaImpacto API

API completa para automatizar el procesamiento de documentos y gestión de correos electrónicos, diseñada especialmente para ONGs e instituciones de impacto social.

## 📋 Tabla de Contenidos

- [Características](#-características)
- [Instalación](#-instalación)
- [Inicio Rápido](#-inicio-rápido)
- [Módulos de la API](#-módulos-de-la-api)
  - [📧 Gmail](#-gmail)
  - [📊 Excel](#-excel)
  - [📄 PDF](#-pdf)
  - [📋 Templates](#-templates)
- [Guía de Uso Paso a Paso](#-guía-de-uso-paso-a-paso)
- [Ejemplos de Consumo](#-ejemplos-de-consumo)
- [Documentación Interactiva](#-documentación-interactiva)
- [Webhooks](#-webhooks)
- [Plantillas](#-plantillas)
- [Variables de Entorno](#-variables-de-entorno)

---

## 🚀 Características

### 📧 **Módulo Gmail**
- ✅ Autenticación OAuth2 segura con Google
- ✅ Envío de correos con texto plano o HTML
- ✅ Webhooks en tiempo real para nuevos correos
- ✅ Filtros personalizados de correos
- ✅ Extracción automática de datos con plantillas
- ✅ Reenvío a webhooks personalizados

### 📊 **Módulo Excel**
- ✅ Procesamiento de archivos `.xlsx`
- ✅ Extracción estructurada de datos
- ✅ Sistema de plantillas para consistencia
- ✅ Conversión a Markdown

### 📄 **Módulo PDF**
- ✅ Análisis con OpenAI Vision API
- ✅ Extracción inteligente de información
- ✅ OCR avanzado con IA
- ✅ Soporte para documentos complejos

### 📋 **Módulo Templates**
- ✅ CRUD completo de plantillas de extracción
- ✅ Configuración flexible de campos
- ✅ Tipos de datos: string, number, array, object, boolean
- ✅ Reutilizable en Gmail, Excel y PDF
- ✅ Versionado automático

---

## 📦 Instalación

### Prerrequisitos

- [Bun](https://bun.sh) v1.0 o superior
- Node.js v18+ (alternativa a Bun)
- Cuenta de Google Cloud con Gmail API habilitado
- Cuenta de OpenAI (para módulo PDF)

### Clonar e Instalar

```bash
# Clonar repositorio
git clone https://github.com/AndresGaibor/hackathon-conectaimpacto.git
cd hackathon-conectaimpacto/backend

# Instalar dependencias
bun install

# O con npm
npm install
```

---

## ⚡ Inicio Rápido

### 1. Configurar Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto:

```bash
# Gmail OAuth2
GMAIL_CLIENT_ID=tu-client-id.apps.googleusercontent.com
GMAIL_CLIENT_SECRET=tu-client-secret
GMAIL_REDIRECT_URI=http://localhost:3223/mail/oauth2callback

# OpenAI (para PDF)
OPENAI_API_KEY=sk-...

# Puerto del servidor
PORT=3223
```

### 2. Iniciar el Servidor

```bash
# Desarrollo con hot reload
bun run dev

# O producción
bun run start
```

El servidor estará disponible en: **http://localhost:3223**

### 3. Ver la Documentación

Abre en tu navegador: **http://localhost:3223/docs**

---

## 📚 Módulos de la API

## 📧 Gmail

### Flujo de Autenticación

#### 1️⃣ Iniciar OAuth2

```bash
GET http://localhost:3223/mail/login
```

**Respuesta:**
```json
{
  "success": true,
  "authUrl": "https://accounts.google.com/o/oauth2/v2/auth?..."
}
```

👉 **Abre la URL en tu navegador** y autoriza la aplicación.

#### 2️⃣ Callback Automático

Google redirigirá automáticamente a:
```
http://localhost:3223/mail/oauth2callback?code=...
```

✅ Los tokens se guardan automáticamente.

### Enviar Correos

```bash
POST http://localhost:3223/mail/
Content-Type: application/json

{
  "to": "destinatario@ejemplo.com",
  "subject": "🎉 ¡Nuevo donante registrado!",
  "body": "Hola, gracias por tu donación de $50"
}
```

**Para enviar HTML:**
```bash
POST http://localhost:3223/mail/
Content-Type: application/json

{
  "to": "destinatario@ejemplo.com",
  "subject": "🎉 ¡Nuevo donante registrado!",
  "body": "Hola, gracias por tu donación de $50",
  "html": "<h1>¡Gracias!</h1><p>Hola, gracias por tu donación de <strong>$50</strong></p>"
}
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Correo enviado exitosamente"
}
```

### Configurar Webhooks

#### 1️⃣ Configurar URL de Webhook Personalizado

```bash
POST http://localhost:3223/mail/custom-webhook
Content-Type: application/json

{
  "url": "https://tu-servidor.com/webhook-correos"
}
```

#### 2️⃣ Crear Filtro de Correos

```bash
POST http://localhost:3223/mail/filters
Content-Type: application/json

{
  "nombre": "Formulario de Donaciones",
  "filtro": {
    "subject": "Nueva donación",
    "from": "formulario@tuong.org"
  },
  "templateId": "template-donaciones"
}
```

**¿Qué hace esto?**
- Cuando llegue un correo que coincida con el filtro (subject + from)
- Se extraerán los datos según la plantilla `template-donaciones`
- Los datos se enviarán a tu webhook personalizado

#### 3️⃣ Recibir Datos en tu Webhook

Tu servidor recibirá:

```json
{
  "email": "correo-original@ejemplo.com",
  "subject": "Nueva donación",
  "from": "formulario@tuong.org",
  "extractedData": {
    "nombre": "Juan Pérez",
    "monto": "50",
    "fecha": "2025-10-02"
  },
  "templateId": "template-donaciones",
  "templateName": "Formulario de Donaciones"
}
```

### Gestión de Filtros

```bash
# Listar todos los filtros
GET http://localhost:3223/mail/filters

# Actualizar un filtro
PUT http://localhost:3223/mail/filters/1
Content-Type: application/json

{
  "nombre": "Donaciones Actualizadas",
  "filtro": { "subject": "Donación" }
}

# Eliminar un filtro
DELETE http://localhost:3223/mail/filters/1
```

---

## 📊 Excel

### Procesar Archivo Excel

```bash
POST http://localhost:3223/excel
Content-Type: multipart/form-data

file: [seleccionar archivo .xlsx]
templateId: template-excel-1 (opcional)
```

**Respuesta:**
```json
{
  "success": true,
  "markdown": "# Datos Extraídos\n\n## Beneficiarios\n- Juan: $50\n- María: $100",
  "data": {
    "beneficiarios": [
      { "nombre": "Juan", "monto": 50 },
      { "nombre": "María", "monto": 100 }
    ]
  }
}
```

### Configurar Plantilla por Defecto

```bash
POST http://localhost:3223/excel/default-template
Content-Type: application/json

{
  "templateId": "template-excel-beneficiarios"
}
```

### Obtener Plantilla por Defecto

```bash
GET http://localhost:3223/excel/default-template
```

**Respuesta:**
```json
{
  "success": true,
  "templateId": "template-excel-beneficiarios"
}
```

---

## 📄 PDF

### Procesar Archivo PDF con IA

```bash
POST http://localhost:3223/pdf
Content-Type: multipart/form-data

file: [seleccionar archivo .pdf]
templateId: template-pdf-recibos (opcional)
```

**Respuesta:**
```json
{
  "success": true,
  "markdown": "# Recibo Procesado\n\n**Monto:** $150\n**Fecha:** 02/10/2025",
  "data": {
    "tipo": "recibo",
    "monto": 150,
    "fecha": "2025-10-02",
    "emisor": "Fundación Ejemplo"
  }
}
```

### Configurar Plantilla por Defecto

```bash
POST http://localhost:3223/pdf/default-template
Content-Type: application/json

{
  "templateId": "template-pdf-recibos"
}
```

---

## 📋 Templates

### Listar Plantillas

```bash
GET http://localhost:3223/templates
```

**Respuesta:**
```json
{
  "success": true,
  "count": 3,
  "templates": [
    {
      "id": "template_1696234567890_abc123",
      "nombre": "Formulario de Donaciones",
      "descripcion": "Extrae datos de correos de donación",
      "configuracion": {
        "nombre_donante": {
          "descripcion": "Nombre completo del donante",
          "tipo": "string",
          "ejemplo": "Juan Pérez"
        },
        "monto": {
          "descripcion": "Monto donado en dólares",
          "tipo": "number",
          "ejemplo": "50"
        }
      },
      "createdAt": "2025-10-02T10:30:00.000Z",
      "updatedAt": "2025-10-02T10:30:00.000Z"
    }
  ]
}
```

### Obtener Plantilla por ID

```bash
GET http://localhost:3223/templates/template_1696234567890_abc123
```

### Crear Nueva Plantilla

```bash
POST http://localhost:3223/templates
Content-Type: application/json

{
  "nombre": "Plantilla de Beneficiarios",
  "descripcion": "Extrae datos de beneficiarios de programas sociales",
  "configuracion": {
    "nombre_completo": {
      "descripcion": "Nombre completo del beneficiario",
      "tipo": "string",
      "ejemplo": "María García"
    },
    "edad": {
      "descripcion": "Edad del beneficiario",
      "tipo": "number",
      "ejemplo": "25"
    },
    "direccion": {
      "descripcion": "Dirección completa",
      "tipo": "string",
      "ejemplo": "Calle 123, Quito, Ecuador"
    },
    "ingresos_mensuales": {
      "descripcion": "Ingresos mensuales en dólares",
      "tipo": "number",
      "ejemplo": "400"
    },
    "miembros_familia": {
      "descripcion": "Lista de miembros de la familia",
      "tipo": "array",
      "ejemplo": "[\"Hijo 1\", \"Hijo 2\"]"
    },
    "activo": {
      "descripcion": "Si el beneficiario está activo en el programa",
      "tipo": "boolean",
      "ejemplo": "true"
    }
  }
}
```

**Tipos de datos disponibles:**
- `string`: Texto (nombres, direcciones, emails)
- `number`: Números (montos, edades, cantidades)
- `array`: Listas (beneficiarios, items, productos)
- `object`: Objetos complejos (dirección con calle/ciudad/país)
- `boolean`: Verdadero/Falso (activo, confirmado, aprobado)

**Respuesta:**
```json
{
  "success": true,
  "message": "Plantilla creada exitosamente",
  "template": {
    "id": "template_1696234567890_xyz789",
    "nombre": "Plantilla de Beneficiarios",
    "descripcion": "Extrae datos de beneficiarios de programas sociales",
    "configuracion": { ... },
    "createdAt": "2025-10-02T11:00:00.000Z",
    "updatedAt": "2025-10-02T11:00:00.000Z"
  }
}
```

### Actualizar Plantilla

```bash
PUT http://localhost:3223/templates/template_1696234567890_abc123
Content-Type: application/json

{
  "nombre": "Plantilla de Donaciones Actualizada",
  "configuracion": {
    "nombre_donante": {
      "descripcion": "Nombre completo del donante",
      "tipo": "string"
    },
    "monto": {
      "descripcion": "Monto en dólares",
      "tipo": "number"
    },
    "metodo_pago": {
      "descripcion": "Método de pago utilizado",
      "tipo": "string",
      "ejemplo": "Tarjeta de crédito"
    }
  }
}
```

**Nota:** Todos los campos son opcionales. Solo se actualizarán los que envíes.

### Eliminar Plantilla

```bash
DELETE http://localhost:3223/templates/template_1696234567890_abc123
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Plantilla eliminada exitosamente"
}
```

⚠️ **Advertencia:** Los filtros de correo que usan esta plantilla dejarán de funcionar después de eliminarla.

---

## 🎯 Guía de Uso Paso a Paso

### Caso de Uso: Automatizar Registro de Donaciones

**Objetivo:** Cuando llegue un correo con "Nueva donación", extraer los datos y guardarlos automáticamente.

#### **Paso 1: Autenticar con Gmail**

```bash
# 1. Iniciar OAuth
curl http://localhost:3223/mail/login

# 2. Abrir la URL que devuelve
# 3. Autorizar la aplicación
```

#### **Paso 2: Crear Plantilla de Extracción**

```bash
POST http://localhost:3223/templates
Content-Type: application/json

{
  "nombre": "Plantilla Donaciones",
  "descripcion": "Extrae datos de correos de donación",
  "configuracion": {
    "campos": [
      {
        "nombre": "nombre_donante",
        "tipo": "texto",
        "requerido": true
      },
      {
        "nombre": "monto",
        "tipo": "numero",
        "requerido": true
      },
      {
        "nombre": "metodo_pago",
        "tipo": "texto",
        "opciones": ["Tarjeta", "Transferencia", "Efectivo"]
      }
    ]
  }
}
```

**Respuesta:**
```json
{
  "success": true,
  "id": "template-donaciones-123",
  "nombre": "Plantilla Donaciones"
}
```

#### **Paso 3: Configurar Webhook**

```bash
# Configurar URL donde recibirás los datos
POST http://localhost:3223/mail/custom-webhook
Content-Type: application/json

{
  "url": "https://tu-app.com/api/donaciones"
}
```

#### **Paso 4: Crear Filtro**

```bash
POST http://localhost:3223/mail/filters
Content-Type: application/json

{
  "nombre": "Filtro Donaciones",
  "filtro": {
    "subject": "Nueva donación",
    "from": "formularios@tuong.org"
  },
  "templateId": "template-donaciones-123"
}
```

#### **Paso 5: Activar Webhook de Gmail**

```bash
POST http://localhost:3223/mail/watch
```

✅ **¡Listo!** Ahora cuando llegue un correo con "Nueva donación", automáticamente:
1. Se extraerán los datos (nombre, monto, método de pago)
2. Se enviarán a tu webhook en `https://tu-app.com/api/donaciones`
3. Tu aplicación puede guardarlos en la base de datos

---

## 💻 Ejemplos de Consumo

### Desde JavaScript/TypeScript

```typescript
// Configuración base
const API_BASE_URL = 'http://localhost:3223';

// 1. Autenticar con Gmail
async function authenticateGmail() {
  const response = await fetch(`${API_BASE_URL}/mail/login`);
  const data = await response.json();
  
  console.log('Abre esta URL:', data.authUrl);
  // El usuario debe abrir la URL y autorizar
}

// 2. Enviar correo (texto plano)
async function sendEmail(to: string, subject: string, body: string) {
  const response = await fetch(`${API_BASE_URL}/mail`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ to, subject, body }),
  });
  
  return response.json();
}

// 2b. Enviar correo con HTML (opcional)
async function sendEmailHTML(to: string, subject: string, body: string, html: string) {
  const response = await fetch(`${API_BASE_URL}/mail`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ to, subject, body, html }),
  });
  
  return response.json();
}

// 3. Procesar Excel
async function processExcel(file: File) {
  const formData = new FormData();
  formData.append('file', file);
  
  const response = await fetch(`${API_BASE_URL}/excel`, {
    method: 'POST',
    body: formData,
  });
  
  return response.json();
}

// 4. Procesar PDF
async function processPDF(file: File, templateId?: string) {
  const formData = new FormData();
  formData.append('file', file);
  if (templateId) {
    formData.append('templateId', templateId);
  }
  
  const response = await fetch(`${API_BASE_URL}/pdf`, {
    method: 'POST',
    body: formData,
  });
  
  return response.json();
}

// 5. Crear filtro de correos
async function createMailFilter(nombre: string, filtro: any, templateId: string) {
  const response = await fetch(`${API_BASE_URL}/mail/filters`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ nombre, filtro, templateId }),
  });
  
  return response.json();
}

// Uso
await authenticateGmail();
await sendEmail('juan@ejemplo.com', 'Hola', 'Gracias por tu donación');

const excelResult = await processExcel(myExcelFile);
console.log('Datos extraídos:', excelResult.data);

const pdfResult = await processPDF(myPDFFile, 'template-recibos');
console.log('Análisis PDF:', pdfResult.markdown);
```

### Desde Python

```python
import requests
from typing import Optional

API_BASE_URL = "http://localhost:3223"

# 1. Autenticar
def authenticate_gmail():
    response = requests.get(f"{API_BASE_URL}/mail/login")
    data = response.json()
    print(f"Abre esta URL: {data['authUrl']}")

# 2. Enviar correo (texto plano)
def send_email(to: str, subject: str, body: str):
    response = requests.post(
        f"{API_BASE_URL}/mail",
        json={"to": to, "subject": subject, "body": body}
    )
    return response.json()

# 2b. Enviar correo con HTML (opcional)
def send_email_html(to: str, subject: str, body: str, html: str):
    response = requests.post(
        f"{API_BASE_URL}/mail",
        json={"to": to, "subject": subject, "body": body, "html": html}
    )
    return response.json()

# 3. Procesar Excel
def process_excel(file_path: str, template_id: Optional[str] = None):
    with open(file_path, 'rb') as f:
        files = {'file': f}
        data = {'templateId': template_id} if template_id else {}
        response = requests.post(f"{API_BASE_URL}/excel", files=files, data=data)
    return response.json()

# 4. Procesar PDF
def process_pdf(file_path: str, template_id: Optional[str] = None):
    with open(file_path, 'rb') as f:
        files = {'file': f}
        data = {'templateId': template_id} if template_id else {}
        response = requests.post(f"{API_BASE_URL}/pdf", files=files, data=data)
    return response.json()

# 5. Crear filtro
def create_mail_filter(nombre: str, filtro: dict, template_id: str):
    response = requests.post(
        f"{API_BASE_URL}/mail/filters",
        json={"nombre": nombre, "filtro": filtro, "templateId": template_id}
    )
    return response.json()

# Uso
authenticate_gmail()
send_email("juan@ejemplo.com", "Hola", "Gracias por tu donación")

excel_result = process_excel("datos.xlsx", "template-excel-1")
print("Datos:", excel_result['data'])

pdf_result = process_pdf("recibo.pdf", "template-recibos")
print("Análisis:", pdf_result['markdown'])
```

### Desde cURL

```bash
# Autenticar
curl http://localhost:3223/mail/login

# Enviar correo
curl -X POST http://localhost:3223/mail \
  -H "Content-Type: application/json" \
  -d '{
    "to": "juan@ejemplo.com",
    "subject": "Hola",
    "body": "Gracias por tu donación"
  }'

# Procesar Excel
curl -X POST http://localhost:3223/excel \
  -F "file=@datos.xlsx" \
  -F "templateId=template-excel-1"

# Procesar PDF
curl -X POST http://localhost:3223/pdf \
  -F "file=@recibo.pdf" \
  -F "templateId=template-recibos"

# Crear filtro
curl -X POST http://localhost:3223/mail/filters \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Donaciones",
    "filtro": {"subject": "Nueva donación"},
    "templateId": "template-donaciones"
  }'
```

---

## 📖 Documentación Interactiva

### Swagger UI

Accede a la documentación interactiva completa en:

👉 **http://localhost:3223/docs**

Aquí podrás:
- ✅ Ver todos los endpoints disponibles
- ✅ Probar las peticiones directamente
- ✅ Ver ejemplos de request/response
- ✅ Explorar los schemas de datos

### OpenAPI Spec

Descarga la especificación OpenAPI en:

👉 **http://localhost:3223/openapi.json**

Úsala para:
- Generar SDKs automáticamente
- Importar en Postman/Insomnia
- Validar integraciones

---

## 🔔 Webhooks

### Configurar Webhook Personalizado

Los webhooks te permiten recibir notificaciones en tiempo real cuando llegan correos que coinciden con tus filtros.

#### 1. Configurar URL

```bash
POST http://localhost:3223/mail/custom-webhook
Content-Type: application/json

{
  "url": "https://tu-servidor.com/webhook"
}
```

#### 2. Crear Filtro con Plantilla

```bash
POST http://localhost:3223/mail/filters
Content-Type: application/json

{
  "nombre": "Filtro de Contacto",
  "filtro": {
    "subject": "Formulario de contacto"
  },
  "templateId": "template-contacto"
}
```

#### 3. Recibir Notificaciones

Tu servidor recibirá un POST con:

```json
{
  "email": "contacto@tuorg.com",
  "subject": "Formulario de contacto",
  "from": "persona@ejemplo.com",
  "extractedData": {
    "nombre": "María García",
    "telefono": "+593 99 123 4567",
    "mensaje": "Necesito información sobre..."
  },
  "templateId": "template-contacto",
  "templateName": "Formulario de Contacto"
}
```

### Implementar el Endpoint de Webhook

**Node.js/Express:**
```javascript
app.post('/webhook', express.json(), (req, res) => {
  const { extractedData, email, subject } = req.body;
  
  // Guardar en base de datos
  await db.contacts.create({
    nombre: extractedData.nombre,
    telefono: extractedData.telefono,
    mensaje: extractedData.mensaje,
    email: email,
  });
  
  res.json({ success: true });
});
```

**Python/FastAPI:**
```python
@app.post("/webhook")
async def receive_webhook(data: dict):
    extracted = data["extractedData"]
    
    # Guardar en base de datos
    await db.contacts.insert({
        "nombre": extracted["nombre"],
        "telefono": extracted["telefono"],
        "mensaje": extracted["mensaje"],
        "email": data["email"]
    })
    
    return {"success": True}
```

---

---

## 🔐 Variables de Entorno

Crea un archivo `.env` con:

```bash
# ===== Gmail OAuth2 =====
GMAIL_CLIENT_ID=tu-client-id.apps.googleusercontent.com
GMAIL_CLIENT_SECRET=tu-client-secret
GMAIL_REDIRECT_URI=http://localhost:3223/mail/oauth2callback

# ===== OpenAI (para PDF) =====
OPENAI_API_KEY=sk-proj-...

# ===== Servidor =====
PORT=3000
NODE_ENV=development

# ===== Opcional: Webhook personalizado =====
CUSTOM_WEBHOOK_URL=https://tu-servidor.com/webhook
```

### Obtener Credenciales de Google

1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Crea un proyecto nuevo
3. Habilita la **Gmail API**
4. Ve a **Credenciales** → **Crear credenciales** → **ID de cliente OAuth 2.0**
5. Configura:
   - Tipo: **Aplicación web**
   - URI de redirección: `http://localhost:3223/mail/oauth2callback`
6. Copia el **Client ID** y **Client Secret**

### Obtener API Key de OpenAI

1. Ve a [OpenAI Platform](https://platform.openai.com/)
2. Inicia sesión
3. Ve a **API Keys**
4. Crea una nueva clave
5. Cópiala (solo se muestra una vez)

---

## 🛠️ Scripts Disponibles

```bash
# Desarrollo con hot reload
bun run dev

# Producción
bun run start

# Generar OpenAPI spec
bun run generate:openapi

# Tests (si existen)
bun test
```

---

## 📊 Estructura del Proyecto

```
backend/
├── src/
│   ├── index.ts                 # Punto de entrada
│   ├── mail/                    # Módulo Gmail
│   │   ├── mail.router.ts
│   │   ├── mail.routes.ts
│   │   ├── mail.model.ts
│   │   ├── mail.controller.ts
│   │   └── mail.storage.ts
│   ├── excel/                   # Módulo Excel
│   │   ├── excel.router.ts
│   │   ├── excel.routes.ts
│   │   ├── excel.model.ts
│   │   └── excel.ts
│   ├── pdf/                     # Módulo PDF
│   │   ├── pdf.router.ts
│   │   ├── pdf.routes.ts
│   │   ├── pdf.model.ts
│   │   └── pdf.ts
│   └── extraction/              # Plantillas
│       ├── templates.router.ts
│       └── templates.storage.ts
├── data/                        # Datos persistentes
│   ├── credentials.json
│   ├── tokens.json
│   ├── mail-filters.json
│   └── watch-state.json
├── scripts/
│   └── generate-openapi.ts     # Script para generar OpenAPI
├── DOCS/                        # Documentación adicional
├── .env                         # Variables de entorno
├── package.json
└── README.md                    # Este archivo
```

---

## 🤝 Contribuir

¿Encontraste un bug o tienes una sugerencia?

1. Abre un **Issue** en GitHub
2. Haz un **Fork** del repositorio
3. Crea tu **Feature Branch** (`git checkout -b feature/AmazingFeature`)
4. **Commit** tus cambios (`git commit -m 'Add some AmazingFeature'`)
5. **Push** a la rama (`git push origin feature/AmazingFeature`)
6. Abre un **Pull Request**

---

## 📝 Licencia

Este proyecto está bajo la licencia MIT.

---

## 🆘 Soporte

- 📧 Email: soporte@conectaimpacto.org
- 📖 Documentación: http://localhost:3223/docs
- 🐛 Issues: https://github.com/AndresGaibor/hackathon-conectaimpacto/issues

---

## 🎉 ¡Listo para Usar!

1. ✅ Configura tus credenciales en `.env`
2. ✅ Ejecuta `bun run dev`
3. ✅ Abre http://localhost:3223/docs
4. ✅ ¡Empieza a automatizar tus procesos!

---

**Hecho con ❤️ para ONGs e instituciones de impacto social**

# Guía para Descargar los Tipos de TypeScript desde Supabase

Esta guía te ayudará a generar automáticamente los tipos de TypeScript basados en tu esquema de base de datos de Supabase.

## Requisitos Previos

- Tener instalado Node.js y npm
- Tener acceso a tu proyecto de Supabase
- Tener configuradas las variables de entorno (ver `.env.example`)

## Opción 1: Usando Supabase CLI (Recomendado)

### 1. Instalar Supabase CLI

```bash
npm install -g supabase
```

### 2. Iniciar sesión en Supabase

```bash
supabase login
```

### 3. Vincular tu proyecto

```bash
supabase link --project-ref <tu-project-ref>
```

Puedes encontrar tu `project-ref` en la URL de tu proyecto Supabase:
`https://app.supabase.com/project/<project-ref>`

### 4. Generar tipos de TypeScript

```bash
supabase gen types typescript --linked > src/types/database.types.ts
```

Esto creará un archivo `database.types.ts` con todos los tipos de tu base de datos.

## Opción 2: Usando la API de Supabase

### 1. Instalar supabase como dependencia de desarrollo

```bash
npm install -D supabase
```

### 2. Agregar script al package.json

Agrega el siguiente script a tu `package.json`:

```json
{
  "scripts": {
    "generate-types": "npx supabase gen types typescript --project-id <tu-project-ref> --schema public > src/types/database.types.ts"
  }
}
```

### 3. Ejecutar el script

```bash
npm run generate-types
```

## Opción 3: Manualmente desde el Dashboard de Supabase

1. Ve a tu proyecto en [Supabase Dashboard](https://app.supabase.com)
2. Ve a **Settings** > **API**
3. Copia la URL del proyecto y el `anon key`
4. Usa el siguiente comando (reemplaza con tus valores):

```bash
npx supabase gen types typescript --project-id <tu-project-ref> > src/types/database.types.ts
```

## Uso de los Tipos Generados

Una vez generados los tipos, puedes usarlos en tu cliente de Supabase:

```typescript
import { createClient } from '@supabase/supabase-js'
import type { Database } from './types/database.types'

const supabase = createClient<Database>(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
)

// Ahora tendrás autocompletado completo y verificación de tipos
const { data, error } = await supabase
  .from('tu_tabla')
  .select('*')
```

## Actualizar los Tipos

Cada vez que realices cambios en tu esquema de base de datos, deberás regenerar los tipos ejecutando el comando de generación nuevamente.

## Automatización (Opcional)

Puedes automatizar la generación de tipos agregando un hook de pre-commit o configurando un workflow de CI/CD que regenere los tipos automáticamente.

### Ejemplo con Husky (pre-commit hook):

```bash
npm install -D husky
npx husky init
echo "npm run generate-types" > .husky/pre-commit
```

## Notas Importantes

- Los tipos se generan basándose en el esquema `public` por defecto
- Si usas otros esquemas, especifícalos con `--schema nombre_schema`
- Mantén el archivo de tipos en `.gitignore` si prefieres generarlo localmente, o inclúyelo en el repositorio para que todo el equipo use los mismos tipos

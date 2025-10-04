# ConectaImpacto Frontend

## Descripción

Frontend del proyecto ConectaImpacto desarrollado con Next.js 14, React 18 y Tailwind CSS. Este proyecto forma parte del hackathon ConectaImpacto y tiene como objetivo conectar profesionales con organizaciones de impacto social.

## Tecnologías Utilizadas

- **Next.js 14** - Framework de React con App Router
- **React 18** - Biblioteca de JavaScript para interfaces de usuario
- **TypeScript** - Superset tipado de JavaScript
- **Tailwind CSS** - Framework de CSS utilitario
- **ESLint** - Herramienta de linting para JavaScript/TypeScript

## Instalación y Configuración

### Prerrequisitos

- Node.js 18 o superior
- npm, yarn o pnpm

### Instalación

1. Navegar al directorio del frontend:
```bash
cd frontend
```

2. Instalar las dependencias:
```bash
npm install
# o
yarn install
# o
pnpm install
```

### Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run start` - Inicia el servidor de producción
- `npm run lint` - Ejecuta ESLint para encontrar problemas en el código
- `npm run type-check` - Verifica los tipos de TypeScript

## Estructura del Proyecto

```
frontend/
├── app/                    # App Router de Next.js
│   ├── globals.css        # Estilos globales con Tailwind
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx          # Página de inicio
│   └── about/            # Página sobre nosotros
├── components/            # Componentes reutilizables
│   ├── Button.tsx        # Componente de botón
│   ├── Card.tsx          # Componente de tarjeta
│   └── Input.tsx         # Componente de input
├── public/               # Archivos estáticos
├── next.config.js        # Configuración de Next.js
├── tailwind.config.js    # Configuración de Tailwind CSS
├── tsconfig.json         # Configuración de TypeScript
└── package.json          # Dependencias y scripts
```

## Características

### Componentes Reutilizables

- **Button**: Componente de botón con múltiples variantes (primary, secondary, outline)
- **Card**: Componente de tarjeta para mostrar contenido estructurado
- **Input**: Componente de input con estilos consistentes

### Páginas

- **Inicio**: Página principal con información sobre la plataforma
- **Sobre nosotros**: Información sobre la misión, visión y equipo

### Estilos y Diseño

- Diseño responsivo con Tailwind CSS
- Paleta de colores personalizada
- Componentes accesibles con soporte para teclado y lectores de pantalla
- Tipografía optimizada con la fuente Inter

## Configuración de Tailwind CSS

El proyecto incluye una configuración personalizada de Tailwind CSS con:

- Colores primarios y secundarios personalizados
- Clases de utilidad personalizadas para botones, tarjetas e inputs
- Configuración responsive optimizada

## Desarrollo

### Agregar Nuevas Páginas

Para agregar una nueva página, crear un archivo `page.tsx` en un directorio dentro de `app/`:

```typescript
// app/nueva-pagina/page.tsx
export default function NuevaPagina() {
  return (
    <main className="container mx-auto px-4 py-8">
      <h1>Nueva Página</h1>
    </main>
  )
}
```

### Crear Nuevos Componentes

Los componentes se almacenan en el directorio `components/`:

```typescript
// components/NuevoComponente.tsx
interface NuevoComponenteProps {
  // Props del componente
}

export default function NuevoComponente(props: NuevoComponenteProps) {
  // Lógica del componente
}
```

## Deployment

### Vercel (Recomendado)

1. Conectar el repositorio con Vercel
2. Configurar el directorio raíz como `frontend`
3. Vercel detectará automáticamente Next.js y configurará el build

### Build Manual

```bash
npm run build
npm run start
```

## Contribución

1. Fork el proyecto
2. Crear una rama para la feature (`git checkout -b feature/nueva-caracteristica`)
3. Commit los cambios (`git commit -m 'Agregar nueva característica'`)
4. Push a la rama (`git push origin feature/nueva-caracteristica`)
5. Abrir un Pull Request

## Licencia

Este proyecto es parte del hackathon ConectaImpacto y está disponible bajo la licencia MIT.

## Contacto

Para más información sobre el proyecto, contactar al equipo de desarrollo del hackathon ConectaImpacto.
# Project Overview

This is a Next.js web application using TypeScript, Tailwind CSS, and several other modern libraries. The project is structured with a clear separation of concerns, with components, services, and hooks organized into feature-based directories.

## Main Technologies

*   **Framework:** [Next.js](https://nextjs.org/) (v15)
*   **Language:** [TypeScript](https://www.typescriptlang.org/)
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
*   **UI Components:** [Radix UI](https://www.radix-ui.com/) and custom components
*   **Data Fetching:** [TanStack Query](https://tanstack.com/query/latest) (React Query)
*   **Backend as a Service (BaaS):** [Supabase](https://supabase.com/)
*   **Form Management:** [Formik](https://formik.org/) and [Yup](https://github.com/jquense/yup)
*   **State Management:** [Zustand](https://zustand-demo.pmnd.rs/)
*   **Notifications:** [Notistack](https://notistack.com/)

## Architecture

The application follows a feature-based architecture, with each feature (e.g., `LandingPage`, `Login`, `Register`) having its own directory containing its components, hooks, and services. A `shared` directory contains reusable components, hooks, and types.

The application uses a client-side rendering approach, with the `'use client'` directive used in many components. Data is fetched from a Supabase backend using TanStack Query.

# Building and Running

## Development

To run the development server, use the following command:

```bash
npm run dev
```

This will start the Next.js development server on `http://localhost:3000`.

## Building

To build the application for production, use the following command:

```bash
npm run build
```

This will create an optimized production build in the `.next` directory.

## Starting the Production Server

To start the production server, use the following command:

```bash
npm run start
```

This will start the Next.js production server.

## Linting

To lint the code, use the following command:

```bash
npm run lint
```

# Development Conventions

*   **Styling:** Use Tailwind CSS for styling.
*   **Components:** Create reusable components in the `src/shared/components` directory.
*   **Data Fetching:** Use TanStack Query for all data fetching.
*   **State Management:** Use Zustand for global state management.
*   **Forms:** Use Formik and Yup for form management and validation.
*   **Backend:** Use Supabase for the backend.
*   **Environment Variables:** Supabase credentials should be stored in `.env.local` as `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

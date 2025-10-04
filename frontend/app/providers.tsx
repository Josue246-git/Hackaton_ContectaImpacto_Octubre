'use client'
import * as React from "react";
import { SnackbarProvider } from 'notistack';
import { customStyles } from '../src/shared/styles/notistackStyles';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

export function Providers({ children }: { children: React.ReactNode }) {

  return (
    <QueryClientProvider client={queryClient}>
      <SnackbarProvider Components={customStyles}>
        {children}
      </SnackbarProvider>
    </QueryClientProvider>
  );
}
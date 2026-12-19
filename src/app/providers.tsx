'use client';

import { Suspense, useState } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { makeQueryClient } from '@/lib/query-client';
import AuthInitializer from '@/components/auth/auth-initializer';

export default function Providers({
  children,
}: {
  children: React.ReactNode;
}) {
  const [queryClient] = useState(makeQueryClient);

  return (
    <QueryClientProvider client={queryClient}>
      <Suspense fallback={null}>
        <AuthInitializer />
      </Suspense>
      {children}
    </QueryClientProvider>
  );
}

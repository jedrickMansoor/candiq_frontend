'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { useCurrentUser } from '@/hooks/queries/auth.queries';
import { useAuthStore } from '@/stores/ui/authStore';

const publicPaths = ['/login', '/register', '/auth', '/password'];

export default function AuthInitializer() {
  const router = useRouter();
  const pathname = usePathname();
  const token = useAuthStore((state) => state.token);
  const user = useAuthStore((state) => state.user);
  const hasHydrated = useAuthStore((state) => state._hasHydrated);
  const hydrateAuth = useAuthStore((state) => state.hydrateAuth);
  const setAuth = useAuthStore((state) => state.setAuth);
  const clearAuth = useAuthStore((state) => state.logout);
  const queryClient = useQueryClient();

  const hasStoredAuth = hasHydrated && Boolean(token || user);
  const isPublicPath = publicPaths.some((path) => pathname.startsWith(path));

  const { data, error, isError } = useCurrentUser(hasStoredAuth && !isPublicPath);

  useEffect(() => {
    hydrateAuth();
  }, [hydrateAuth]);

  useEffect(() => {
    if (data && !isError) {
      setAuth(token ?? '', data);
    }
  }, [data, isError, token, setAuth]);

  useEffect(() => {
    if (!isError) return;
    const status = (error as { response?: { status?: number } } | null)
      ?.response?.status;
    if (status !== 401 && status !== 403) return;
    console.warn('[auth-debug] AuthInitializer: /auth/me failed with', status, 'on', pathname, '→ /login');
    queryClient.removeQueries({ queryKey: ['auth', 'me'], exact: true });
    clearAuth();
    if (!isPublicPath) {
      router.replace('/login');
    }
  }, [isError, error, isPublicPath, clearAuth, router, queryClient, pathname]);

  return null;
}

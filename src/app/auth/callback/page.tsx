'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { authService } from '@/services/auth.service';
import { useAuthStore } from '@/stores/ui/authStore';
import type { User } from '@/types/auth.types';

type CallbackUser = Partial<User> & {
  fullName?: string | null;
  profilePicture?: string | null;
};

function getDashboardPath(role: User['role']) {
  if (role === 'admin') return '/admin/dashboard';
  if (role === 'hr') return '/hr/dashboard';
  return '/dashboard';
}

export default function AuthCallbackPage() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);

  useEffect(() => {
    let cancelled = false;

    async function handleCallback() {
      try {
        const response = await authService.getCurrentUser();
        const body =
          response && typeof response === 'object' && 'data' in response
            ? response.data
            : response;
        const payload = body as { user?: CallbackUser } & CallbackUser;
        const rawUser = payload.user ?? payload;
        const id = rawUser.id ?? rawUser._id ?? rawUser.profile?.userId;

        if (!id || !rawUser.email || !rawUser.role) {
          throw new Error('The authenticated user response is incomplete.');
        }

        const user: User = {
          ...rawUser,
          id,
          email: rawUser.email,
          role: rawUser.role,
          profile: rawUser.profile ?? {
            fullName: rawUser.fullName ?? null,
            profilePicture: rawUser.profilePicture ?? null,
            summary: null,
          },
        } as User;

        if (cancelled) return;
        setAuth('', user);
        router.replace(getDashboardPath(user.role));
      } catch (error) {
        console.error('Google authentication failed:', error);
        if (!cancelled) router.replace('/login?error=google_auth_failed');
      }
    }

    void handleCallback();
    return () => {
      cancelled = true;
    };
  }, [router, setAuth]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="text-center">
        <p className="text-lg font-medium text-foreground">
          Completing authentication...
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          Please wait while we redirect you.
        </p>
      </div>
    </main>
  );
}

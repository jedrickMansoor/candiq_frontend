'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';
import { Avatar } from '@/components/shared/avatar';
import { Button } from '@/components/ui/button';
import { useLogoutAction } from '@/hooks/mutations/auth.mutations';
import { useAuthStore } from '@/stores/ui/authStore';

export default function ApplicantDashboardPage() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const hasHydrated = useAuthStore((state) => state._hasHydrated);
  const { logout, isPending } = useLogoutAction();

  useEffect(() => {
    if (hasHydrated && (!user || user.role !== 'user')) {
      const destination =
        user?.role === 'admin'
          ? '/admin/dashboard'
          : user?.role === 'hr'
            ? '/hr/dashboard'
            : '/login';
      router.replace(destination);
    }
  }, [hasHydrated, router, user]);

  if (!hasHydrated || !user || user.role !== 'user') return null;

  const name = user.profile?.fullName || 'Applicant';

  return (
    <main className="flex min-h-screen items-center justify-center bg-surface-muted p-6">
      <section className="flex w-full max-w-md flex-col items-center rounded-2xl bg-surface-card p-8 text-center">
        <Avatar
          name={name}
          imageUrl={user.profile?.profilePicture}
          size={112}
          themeColor="gray"
        />
        <h1 className="mt-5 text-2xl font-semibold text-text-primary">{name}</h1>
        <p className="mt-2 text-sm text-text-muted">{user.email}</p>
        <Button
          type="button"
          variant="outline"
          className="mt-6"
          onClick={() => void logout()}
          disabled={isPending}
        >
          <LogOut aria-hidden="true" />
          Logout
        </Button>
      </section>
    </main>
  );
}

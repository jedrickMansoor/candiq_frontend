'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AdminShell from '@/components/admin/admin-shell';
import HrShell from '@/components/hr/hr-shell';
import CreateJobPage from '@/components/common/CreateJobPage';
import { useAuthStore } from '@/stores/ui/authStore';

export default function GlobalCreateJobPage() {
  const router = useRouter();
  const role = useAuthStore((state) => state.user?.role);
  const hasHydrated = useAuthStore((state) => state._hasHydrated);

  useEffect(() => {
    if (!hasHydrated || role === 'admin' || role === 'hr') return;
    router.replace(role === 'user' ? '/dashboard' : '/login');
  }, [hasHydrated, role, router]);

  if (!hasHydrated || (role !== 'admin' && role !== 'hr')) return null;

  const content = (
    <CreateJobPage
      cancelHref={role === 'admin' ? '/admin/jobs' : '/hr/jobs'}
    />
  );

  return role === 'admin' ? (
    <AdminShell>{content}</AdminShell>
  ) : (
    <HrShell>{content}</HrShell>
  );
}

'use client';

import Image from 'next/image';
import { useAuthStore } from '@/stores/ui/authStore';
import PageBreadcrumb from '@/components/common/page-breadcrumb';

export default function NotAvailableContent({ feature }: { feature?: string }) {
  const role = useAuthStore((state) => state.user?.role);
  const dashboardHref =
    role === 'admin'
      ? '/admin/dashboard'
      : role === 'hr'
        ? '/hr/dashboard'
        : '/dashboard';

  return (
    <main className="min-h-[100dvh] bg-surface-muted p-5 sm:p-8">
      <div className="mx-auto w-full lg:w-3/5">
        <PageBreadcrumb
          items={[
            { label: 'Dashboard', href: dashboardHref },
            { label: feature ?? 'Feature Not Available' },
          ]}
        />
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-text-primary">
            {feature ?? 'Feature Not Available'}
          </h1>
          <p className="mt-2 text-sm text-text-secondary">
            This feature will be added in next work.
          </p>
        </header>

        <div className="flex justify-center">
          <Image
            src="/images/illustrations/doc-emp.png"
            alt=""
            aria-hidden="true"
            width={320}
            height={320}
            className="h-auto w-full max-w-xs object-contain sm:max-w-sm"
            priority
          />
        </div>
      </div>
    </main>
  );
}

'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { useRouter } from 'next/navigation';
import { Suspense } from 'react';
import HrSidebar from '@/components/hr/hr-sidebar';
import AdminTopbar from '@/components/admin/admin-topbar';
import { useAuthStore } from '@/stores/ui/authStore';

export default function HrShell({ children }: { children: React.ReactNode }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(true);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const router = useRouter();
  const token = useAuthStore((state) => state.token);
  const user = useAuthStore((state) => state.user);
  const hasHydrated = useAuthStore((state) => state._hasHydrated);

  useEffect(() => {
    if (!hasHydrated) return;

    if (!token && !user) {
      console.warn('[auth-debug] HrShell: no token/user → /login');
      router.replace('/login');
      return;
    }
    if (user && user.role !== 'hr') {
      router.replace(
        user.role === 'admin' ? '/admin/dashboard' : '/dashboard',
      );
    }
  }, [hasHydrated, token, user, router]);

  const unauthorized =
    mounted &&
    hasHydrated &&
    ((!token && !user) || (user !== null && user.role !== 'hr'));

  if (!mounted || !hasHydrated || unauthorized) {
    return <div className="min-h-screen bg-background" />;
  }

  return (
    <div className="flex min-h-screen bg-background">
      {mobileNavOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileNavOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
        />
      )}
      <Suspense
        fallback={
          <aside
            aria-hidden="true"
            className={`hidden min-h-screen shrink-0 bg-brand-secondary transition-[width] duration-300 md:block ${sidebarCollapsed ? 'w-16' : 'w-56'}`}
          />
        }
      >
        <HrSidebar collapsed={sidebarCollapsed} />
        <HrSidebar
          collapsed={false}
          mobile
          mobileOpen={mobileNavOpen}
          onNavigate={() => setMobileNavOpen(false)}
        />
      </Suspense>
      <div className="flex min-w-0 flex-1 flex-col">
        <AdminTopbar
          onToggleSidebar={() => setSidebarCollapsed((collapsed) => !collapsed)}
          sidebarCollapsed={sidebarCollapsed}
          onToggleMobileNav={() => setMobileNavOpen((open) => !open)}
        />
        <main className="min-w-0 flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  );
}

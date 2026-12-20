"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/ui/authStore";
import { getDashboardFallbackHref } from "@/utils/notification/notification-navigation";

export default function Home() {
  const router = useRouter();
  const hasHydrated = useAuthStore((state) => state._hasHydrated);
  const token = useAuthStore((state) => state.token);
  const user = useAuthStore((state) => state.user);

  useEffect(() => {
    if (!hasHydrated) return;

    if (token || user) {
      router.replace(getDashboardFallbackHref(user?.role));
      return;
    }

    router.replace("/login");
  }, [hasHydrated, router, token, user]);

  return (
    <main
      className="min-h-[100dvh] bg-surface-muted"
      aria-label="Opening Candiq"
    />
  );
}

"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import AdminShell from "@/components/admin/admin-shell";
import HrShell from "@/components/hr/hr-shell";
import EditJobContent from "@/components/common/edit-job-content";
import { useAuthStore } from "@/stores/ui/authStore";

export default function GlobalEditJobPage({ jobId }: { jobId: string }) {
  const router = useRouter();
  const role = useAuthStore((state) => state.user?.role);
  const hasHydrated = useAuthStore((state) => state._hasHydrated);

  useEffect(() => {
    if (!hasHydrated || role === "admin" || role === "hr") return;
    router.replace(
      role === "user" ? "/dashboard" : "/login",
    );
  }, [hasHydrated, role, router]);

  if (!hasHydrated || (role !== "admin" && role !== "hr")) return null;

  const content = <EditJobContent jobId={jobId} />;

  return role === "admin" ? (
    <AdminShell>{content}</AdminShell>
  ) : (
    <HrShell>{content}</HrShell>
  );
}

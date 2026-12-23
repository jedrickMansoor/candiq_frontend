"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/ui/authStore";
import PageBreadcrumb from "@/components/common/page-breadcrumb";
import { ChatSidebar } from "@/components/chat/chat-sidebar";
import { useConversations } from "@/hooks/queries/chat.queries";

export default function AllChatsPage() {
  const router = useRouter();
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null);
  const role = useAuthStore((state) => state.user?.role);
  const conversationsQuery = useConversations({ page: 1, limit: 30 });
  const conversations = useMemo(
    () => conversationsQuery.data?.conversations ?? [],
    [conversationsQuery.data?.conversations],
  );
  const dashboardHref =
    role === "admin"
      ? "/admin/dashboard"
      : role === "hr"
        ? "/hr/dashboard"
        : "/dashboard";

  useEffect(() => {
    const desktopMedia = window.matchMedia("(min-width: 769px)");
    const updateDesktop = () => setIsDesktop(desktopMedia.matches);

    updateDesktop();
    desktopMedia.addEventListener("change", updateDesktop);

    return () => desktopMedia.removeEventListener("change", updateDesktop);
  }, []);

  useEffect(() => {
    if (
      isDesktop &&
      conversationsQuery.isSuccess &&
      conversations[0]
    ) {
      router.replace(`/chat/${conversations[0]._id}`);
    }
  }, [
    conversations,
    conversationsQuery.isSuccess,
    isDesktop,
    router,
  ]);

  if (isDesktop !== false) {
    return (
      <main className="flex h-dvh flex-col overflow-hidden bg-surface-muted p-5 sm:p-8">
        <div className="mx-auto flex min-h-0 w-full flex-1 flex-col overflow-hidden">
          <PageBreadcrumb
            items={[
              { label: "Dashboard", href: dashboardHref },
              { label: "Chat" },
            ]}
          />

          <section className="mt-6 min-h-0 flex-1 overflow-hidden rounded-xl border border-border-default bg-surface-card">
            <ChatSidebar
              conversations={[]}
              activeConversationId={null}
              isPending
              isError={false}
              onSelectConversation={() => undefined}
            />
          </section>
        </div>
      </main>
    );
  }

  return (
    <main className="flex h-dvh flex-col overflow-hidden bg-surface-muted p-5 sm:p-8">
      <div className="mx-auto flex min-h-0 w-full flex-1 flex-col overflow-hidden">
        <PageBreadcrumb
          items={[
            { label: "Dashboard", href: dashboardHref },
            { label: "Chat" },
          ]}
        />

        <section className="mt-6 min-h-0 flex-1 overflow-hidden rounded-xl border border-border-default bg-surface-card">
          <ChatSidebar
            conversations={conversations}
            activeConversationId={null}
            isPending={conversationsQuery.isPending}
            isError={conversationsQuery.isError}
            onSelectConversation={(id) => router.push(`/chat/${id}`)}
          />
        </section>
      </div>
    </main>
  );
}

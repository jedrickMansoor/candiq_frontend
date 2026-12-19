'use client';

import { useEffect } from 'react';
import { CheckCheck, LoaderCircle } from 'lucide-react';
import { useQueryClient } from '@tanstack/react-query';
import { NotificationItem } from '@/components/notifications/notification-item';
import { Button } from '@/components/ui/button';
import {
  useMarkAllNotificationsAsRead,
  useMarkNotificationAsRead,
} from '@/hooks/mutations/notifications.mutations';
import { useInfiniteNotifications } from '@/hooks/queries/notifications.queries';
import { useSocket } from '@/hooks/socket/useSocket';
import { useAuthStore } from '@/stores/ui/authStore';
import PageBreadcrumb from '@/components/common/page-breadcrumb';
import {
  getDashboardFallbackHref,
  getSenderId,
} from '@/utils/notification/notification-navigation';

export default function NotificationsPage() {
  const notificationsQuery = useInfiniteNotifications({ limit: 10 });
  const markAsRead = useMarkNotificationAsRead();
  const markAllAsRead = useMarkAllNotificationsAsRead();
  const { socket } = useSocket();
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.user);
  const currentUserId = user?.id;
  const fetchedNotifications =
    notificationsQuery.data?.pages.flatMap((page) => page.notifications) ?? [];
  const notifications = fetchedNotifications.filter(
    (notification) =>
      !currentUserId || getSenderId(notification) !== currentUserId,
  );
  const hasUnread = notifications.some((notification) => !notification.seen);

  useEffect(() => {
    if (!socket) return;

    const handleNewNotification = () => {
      void queryClient.invalidateQueries({ queryKey: ['notifications'] });
    };

    socket.on('new:notification', handleNewNotification);
    socket.on('notification:new', handleNewNotification);
    return () => {
      socket.off('new:notification', handleNewNotification);
      socket.off('notification:new', handleNewNotification);
    };
  }, [queryClient, socket]);

  return (
    <main className="min-h-[100dvh] bg-surface-muted p-5 sm:p-8">
      <div className="mx-auto w-full lg:w-3/5">
        <PageBreadcrumb
          items={[
            { label: 'Dashboard', href: getDashboardFallbackHref(user?.role) },
            { label: 'Notifications' },
          ]}
        />

        <header className="mb-6">
          <h1 className="text-3xl font-bold text-text-primary">Notifications</h1>
        </header>

        <section className="rounded-xl bg-surface-card p-5">
          <div className="mb-4 flex items-center justify-between gap-3 border-b border-border-default pb-3">
            <p className="text-sm font-medium text-text-secondary">
              {notifications.length
                ? `${notifications.filter((item) => !item.seen).length} unread`
                : 'Recent updates'}
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={!hasUnread || markAllAsRead.isPending}
              onClick={() => markAllAsRead.mutate()}
            >
              {markAllAsRead.isPending ? (
                <LoaderCircle aria-hidden="true" className="animate-spin" />
              ) : (
                <CheckCheck aria-hidden="true" />
              )}
              Read all
            </Button>
          </div>

          {notificationsQuery.isLoading ? (
            <p className="py-8 text-center text-sm text-text-muted" aria-live="polite">
              Loading notifications...
            </p>
          ) : notificationsQuery.isError ? (
            <p className="py-8 text-center text-sm text-destructive" role="alert">
              Could not load notifications.
            </p>
          ) : notifications.length ? (
            <>
              <ul className="space-y-2">
                {notifications.map((notification) => (
                  <NotificationItem
                    key={notification._id}
                    notification={notification}
                    role={user?.role}
                    onMarkAsRead={(id) => markAsRead.mutate(id)}
                  />
                ))}
              </ul>
              {notificationsQuery.hasNextPage && (
                <div className="mt-4 text-center">
                  <Button
                    type="button"
                    variant="outline"
                    disabled={notificationsQuery.isFetchingNextPage}
                    onClick={() => notificationsQuery.fetchNextPage()}
                  >
                    {notificationsQuery.isFetchingNextPage && (
                      <LoaderCircle aria-hidden="true" className="animate-spin" />
                    )}
                    Load more
                  </Button>
                </div>
              )}
            </>
          ) : (
            <p className="py-8 text-center text-sm text-text-muted">
              You have no notifications.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}

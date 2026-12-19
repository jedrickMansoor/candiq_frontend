'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Bell, CheckCheck, LoaderCircle } from 'lucide-react';
import { useQueryClient } from '@tanstack/react-query';
import { NotificationItem } from '@/components/notifications/notification-item';
import { ReusableDrawer } from '@/components/shared/reusable-drawer';
import { Button } from '@/components/ui/button';
import {
  useMarkAllNotificationsAsRead,
  useMarkNotificationAsRead,
} from '@/hooks/mutations/notifications.mutations';
import { useInfiniteNotifications } from '@/hooks/queries/notifications.queries';
import { useSocket } from '@/hooks/socket/useSocket';
import { useAuthStore } from '@/stores/ui/authStore';
import { getSenderId } from '@/utils/notification/notification-navigation';

export function NotificationDrawer() {
  const [open, setOpen] = useState(false);
  const notificationsQuery = useInfiniteNotifications({ limit: 5 });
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

  const unreadDot = hasUnread ? (
    <span
      aria-hidden="true"
      className="absolute right-1.5 top-1.5 size-2 rounded-full bg-primary"
    />
  ) : null;

  return (
    <>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        nativeButton={false}
        render={<Link href="/notifications" aria-label="Notifications" />}
        className="relative md:hidden"
      >
        <Bell aria-hidden="true" />
        {unreadDot}
      </Button>
      <ReusableDrawer
        open={open}
        onOpenChange={setOpen}
        trigger={
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Notifications"
            className="relative hidden md:inline-flex"
          >
            <Bell aria-hidden="true" />
            {unreadDot}
          </Button>
        }
      title="Notifications"
      description="Your latest updates"
      className="w-[min(26rem,100vw)]"
      footer={
        <div className="flex items-center justify-between">
          {notificationsQuery.hasNextPage ? (
            <Button
              type="button"
              variant="outline"
              disabled={notificationsQuery.isFetchingNextPage}
              onClick={() => notificationsQuery.fetchNextPage()}
            >
              {notificationsQuery.isFetchingNextPage && (
                <LoaderCircle aria-hidden="true" className="animate-spin" />
              )}
              Show more
            </Button>
          ) : (
            <p className="text-xs text-text-muted">
              {notifications.length ? "You're all caught up." : 'No notifications yet.'}
            </p>
          )}
          <Link
            href="/notifications"
            onClick={() => setOpen(false)}
            className="text-sm font-medium text-primary hover:underline"
          >
            See all
          </Link>
        </div>
      }
    >
      {notifications.length > 0 && (
        <div className="mb-3 flex justify-end">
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
      )}

      {notificationsQuery.isLoading ? (
        <p className="py-8 text-center text-sm text-text-muted" aria-live="polite">
          Loading notifications...
        </p>
      ) : notificationsQuery.isError ? (
        <p className="py-8 text-center text-sm text-destructive" role="alert">
          Could not load notifications.
        </p>
      ) : notifications.length ? (
        <ul className="space-y-2">
          {notifications.map((notification) => (
            <NotificationItem
              key={notification._id}
              notification={notification}
              role={user?.role}
              onMarkAsRead={(id) => markAsRead.mutate(id)}
              onNavigate={() => setOpen(false)}
            />
          ))}
        </ul>
      ) : (
        <p className="py-8 text-center text-sm text-text-muted">
          You have no notifications.
        </p>
      )}
      </ReusableDrawer>
    </>
  );
}

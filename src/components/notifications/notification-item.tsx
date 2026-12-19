'use client';

import { useRouter } from 'next/navigation';
import { Avatar } from '@/components/shared/avatar';
import type { User } from '@/types/auth.types';
import type { Notification } from '@/types/notification.types';
import { formatDateAndTime } from '@/utils/date-utils';
import { getNotificationHref } from '@/utils/notification/notification-navigation';

interface NotificationItemProps {
  notification: Notification;
  role?: User['role'];
  onMarkAsRead: (id: string) => void;
  onNavigate?: () => void;
}

export function NotificationItem({
  notification,
  role,
  onMarkAsRead,
  onNavigate,
}: NotificationItemProps) {
  const router = useRouter();
  const isSystem = notification.senderType === 'system';
  const sender =
    typeof notification.sender === 'object' && notification.sender
      ? notification.sender
      : null;
  const senderName = isSystem
    ? 'Candiq'
    : sender?.profile?.fullName ?? sender?.fullName ?? sender?.name ?? 'User';
  const targetHref = getNotificationHref(notification, role);

  const handleClick = () => {
    if (!notification.seen) {
      onMarkAsRead(notification._id);
    }

    if (targetHref) {
      onNavigate?.();
      router.push(targetHref);
    }
  };

  return (
    <li>
      <button
        type="button"
        onClick={handleClick}
        className={`flex w-full cursor-pointer gap-3 rounded-xl p-3 text-left transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-primary ${notification.seen ? '' : 'bg-surface-subtle'}`}
      >
        <Avatar
          name={senderName}
          imageUrl={
            isSystem
              ? '/logo.svg'
              : sender?.profile?.profilePicture ?? sender?.profilePicture
          }
          size={40}
          themeColor={isSystem ? 'white' : 'gray'}
          imageClassName={isSystem ? 'object-cover object-left' : 'object-cover'}
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <p className="truncate text-sm font-semibold text-text-primary">
              {senderName}
            </p>
            {!notification.seen && (
              <span
                aria-label="Unread notification"
                title="Unread"
                className="mt-1.5 size-2 shrink-0 rounded-full bg-primary"
              />
            )}
          </div>
          <p className="mt-1 text-sm font-medium text-text-primary">
            {notification.title}
          </p>
          <p className="mt-1 whitespace-pre-wrap break-words text-sm leading-5 text-text-secondary">
            {notification.message}
          </p>
          <time
            dateTime={notification.createdAt}
            className="mt-2 block text-xs text-text-muted"
          >
            {formatDateAndTime(notification.createdAt)}
          </time>
        </div>
      </button>
    </li>
  );
}

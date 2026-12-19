import type { User } from '@/types/auth.types';
import type { Notification } from '@/types/notification.types';

export function getSenderId(notification: Notification) {
  if (typeof notification.sender === 'string') return notification.sender;
  return notification.sender?._id ?? notification.sender?.id;
}

export function getNotificationHref(
  notification: Notification,
  role?: User['role'],
): string | null {
  if (notification.senderType === 'system') return null;

  const sourceType = notification.source?.type;
  const sourceId = notification.source?.id;

  if (!sourceType || !sourceId) return null;

  switch (sourceType) {
    case 'applicant':
      if (role === 'admin') return `/admin/candidates?applicantId=${sourceId}`;
      if (role === 'hr') return `/hr/candidates?applicantId=${sourceId}`;
      return '/dashboard';
    case 'job':
      if (role === 'admin') return `/admin/jobs/${sourceId}`;
      if (role === 'hr') return '/hr/jobs';
      return '/dashboard';
    case 'interview':
      if (role === 'admin' || role === 'hr') return `/interviews/${sourceId}`;
      return '/dashboard';
    case 'employee':
      if (role === 'admin') return `/admin/hrEmployees/${sourceId}/edit`;
      if (role === 'hr') return '/hr/dashboard';
      return '/dashboard';
    default:
      return null;
  }
}

export function getDashboardFallbackHref(role?: User['role']): string {
  if (role === 'admin') return '/admin/dashboard';
  if (role === 'hr') return '/hr/dashboard';
  return '/dashboard';
}

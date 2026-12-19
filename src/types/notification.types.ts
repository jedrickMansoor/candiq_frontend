export type NotificationSourceType =
  | 'job'
  | 'applicant'
  | 'employee'
  | 'interview';

export interface NotificationSource {
  id: string | null;
  type: NotificationSourceType | null;
}

export interface NotificationSender {
  _id?: string;
  id?: string;
  email?: string;
  role?: string;
  fullName?: string | null;
  name?: string | null;
  profilePicture?: string | null;
  profile?: {
    fullName?: string | null;
    profilePicture?: string | null;
  } | null;
}

export interface Notification {
  _id: string;
  user: string;
  sender: NotificationSender | string | null;
  senderType: 'user' | 'system';
  title: string;
  message: string;
  type: string;
  priority: string;
  seen: boolean;
  readAt: string | null;
  source: NotificationSource | null;
  createdAt: string;
  updatedAt: string;
}

export interface NotificationQueryParams {
  seen?: boolean;
  type?: string;
  page?: number;
  limit?: number;
}

export interface NotificationsResponse {
  notifications: Notification[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface ReadNotificationResponse {
  message: string;
  notification: Notification;
}

export interface ReadAllNotificationsResponse {
  message: string;
  modifiedCount: number;
}

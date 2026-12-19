import api from '@/lib/axios';
import type {
  NotificationQueryParams,
  NotificationsResponse,
  ReadAllNotificationsResponse,
  ReadNotificationResponse,
} from '@/types/notification.types';

export const notificationService = {
  getNotifications: async (
    params: NotificationQueryParams = {},
  ): Promise<NotificationsResponse> => {
    const { data } = await api.get('/notifications', { params });
    return data;
  },

  markAsRead: async (id: string): Promise<ReadNotificationResponse> => {
    const { data } = await api.patch(`/notifications/${id}/read`);
    return data;
  },

  markAllAsRead: async (): Promise<ReadAllNotificationsResponse> => {
    const { data } = await api.patch('/notifications/read-all');
    return data;
  },
};

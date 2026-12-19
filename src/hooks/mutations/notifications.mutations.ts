import { useMutation, useQueryClient } from '@tanstack/react-query';
import { notificationService } from '@/services/notification.service';
import {
  markAllNotificationsAsReadInCache,
  markNotificationAsReadInCache,
} from '@/utils/notification/notification-cache';

export const useMarkNotificationAsRead = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => notificationService.markAsRead(id),
    onSuccess: async (response, id) => {
      markNotificationAsReadInCache(
        queryClient,
        id,
        response.notification?.readAt,
      );
      await queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
};

export const useMarkAllNotificationsAsRead = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => notificationService.markAllAsRead(),
    onSuccess: async () => {
      markAllNotificationsAsReadInCache(queryClient);
      await queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
};

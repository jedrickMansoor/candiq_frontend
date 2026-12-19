import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { notificationService } from '@/services/notification.service';
import type { NotificationQueryParams } from '@/types/notification.types';

export const useNotifications = (params: NotificationQueryParams = {}) =>
  useQuery({
    queryKey: ['notifications', params],
    queryFn: () => notificationService.getNotifications(params),
  });

export const useInfiniteNotifications = (
  params: Omit<NotificationQueryParams, 'page'> = {},
) =>
  useInfiniteQuery({
    queryKey: ['notifications', 'infinite', params],
    initialPageParam: 1,
    queryFn: ({ pageParam }) =>
      notificationService.getNotifications({ ...params, page: pageParam }),
    getNextPageParam: (lastPage) =>
      lastPage.pagination.page < lastPage.pagination.totalPages
        ? lastPage.pagination.page + 1
        : undefined,
  });

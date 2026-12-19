import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { activityService } from '@/services/activity.service';
import type { ActivityQueryParams } from '@/types/activity.types';

export const useActivities = (params: ActivityQueryParams = {}) => {
  const normalizedParams: ActivityQueryParams = {
    page: params.page ?? 1,
    limit: params.limit ?? 4,
    ...(params.type ? { type: params.type } : {}),
  };

  return useQuery({
    queryKey: ['activities', normalizedParams],
    queryFn: () => activityService.getActivities(normalizedParams),
  });
};

export const useInfiniteActivities = (
  params: Omit<ActivityQueryParams, 'page'> = {},
) => {
  const normalizedParams: Omit<ActivityQueryParams, 'page'> = {
    limit: params.limit ?? 4,
    ...(params.type ? { type: params.type } : {}),
  };

  return useInfiniteQuery({
    queryKey: ['activities', 'infinite', normalizedParams],
    initialPageParam: 1,
    queryFn: ({ pageParam }) =>
      activityService.getActivities({ ...normalizedParams, page: pageParam }),
    getNextPageParam: (lastPage) =>
      lastPage.pagination.page < lastPage.pagination.totalPages
        ? lastPage.pagination.page + 1
        : undefined,
  });
};

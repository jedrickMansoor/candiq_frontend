import type { QueryClient, QueryKey } from '@tanstack/react-query';
import type {
  Notification,
  NotificationQueryParams,
  NotificationsResponse,
} from '@/types/notification.types';

type NotificationPage = NotificationsResponse;

interface InfiniteNotificationData {
  pages: NotificationPage[];
  pageParams: unknown[];
}

function getQueryParams(queryKey: QueryKey): NotificationQueryParams | undefined {
  const params = queryKey[1] === 'infinite' ? queryKey[2] : queryKey[1];
  return params && typeof params === 'object'
    ? (params as NotificationQueryParams)
    : undefined;
}

function matchesFilters(
  notification: Notification,
  params: NotificationQueryParams | undefined,
) {
  if (params?.seen !== undefined && notification.seen !== params.seen) {
    return false;
  }
  if (params?.type && notification.type !== params.type) return false;
  return true;
}

function isNotificationPage(value: unknown): value is NotificationPage {
  return Boolean(
    value &&
      typeof value === 'object' &&
      Array.isArray((value as NotificationPage).notifications) &&
      (value as NotificationPage).pagination,
  );
}

function addToPage(page: NotificationPage, notification: Notification) {
  if (page.notifications.some((item) => item._id === notification._id)) {
    return page;
  }

  return {
    ...page,
    notifications:
      page.pagination.page === 1
        ? [notification, ...page.notifications].slice(0, page.pagination.limit)
        : page.notifications,
    pagination: {
      ...page.pagination,
      total: page.pagination.total + 1,
    },
  };
}

export function addNotificationToCache(
  queryClient: QueryClient,
  notification: Notification,
) {
  const matchingQueries = queryClient.getQueryCache().findAll({
    queryKey: ['notifications'],
  });

  for (const query of matchingQueries) {
    if (!matchesFilters(notification, getQueryParams(query.queryKey))) continue;

    queryClient.setQueryData(query.queryKey, (oldData: unknown) => {
      if (isNotificationPage(oldData)) return addToPage(oldData, notification);

      if (
        oldData &&
        typeof oldData === 'object' &&
        Array.isArray((oldData as InfiniteNotificationData).pages)
      ) {
        const infiniteData = oldData as InfiniteNotificationData;
        if (
          infiniteData.pages.some((page) =>
            page.notifications.some((item) => item._id === notification._id),
          )
        ) {
          return oldData;
        }

        const [firstPage] = infiniteData.pages;
        if (!firstPage) return oldData;
        const total = firstPage.pagination.total + 1;

        return {
          ...infiniteData,
          pages: infiniteData.pages.map((page, index) => ({
            ...page,
            notifications:
              index === 0 && page.pagination.page === 1
                ? [notification, ...page.notifications].slice(0, page.pagination.limit)
                : page.notifications,
            pagination: {
              ...page.pagination,
              total,
              totalPages: Math.ceil(total / page.pagination.limit),
            },
          })),
        };
      }

      return oldData;
    });
  }
}

function updateNotificationPages(
  oldData: unknown,
  updater: (notifications: Notification[]) => Notification[],
) {
  if (isNotificationPage(oldData)) {
    return {
      ...oldData,
      notifications: updater(oldData.notifications),
    };
  }

  if (
    oldData &&
    typeof oldData === 'object' &&
    Array.isArray((oldData as InfiniteNotificationData).pages)
  ) {
    const infiniteData = oldData as InfiniteNotificationData;
    return {
      ...infiniteData,
      pages: infiniteData.pages.map((page) => ({
        ...page,
        notifications: updater(page.notifications),
      })),
    };
  }

  return oldData;
}

export function markNotificationAsReadInCache(
  queryClient: QueryClient,
  notificationId: string,
  readAt?: string | null,
) {
  const timestamp = readAt ?? new Date().toISOString();
  const matchingQueries = queryClient.getQueryCache().findAll({
    queryKey: ['notifications'],
  });

  for (const query of matchingQueries) {
    const params = getQueryParams(query.queryKey);
    queryClient.setQueryData(query.queryKey, (oldData: unknown) =>
      updateNotificationPages(oldData, (notifications) => {
        if (params?.seen === false) {
          return notifications.filter((item) => item._id !== notificationId);
        }

        return notifications.map((item) =>
          item._id === notificationId
            ? { ...item, seen: true, readAt: item.readAt ?? timestamp }
            : item,
        );
      }),
    );
  }
}

export function markAllNotificationsAsReadInCache(queryClient: QueryClient) {
  const timestamp = new Date().toISOString();
  const matchingQueries = queryClient.getQueryCache().findAll({
    queryKey: ['notifications'],
  });

  for (const query of matchingQueries) {
    const params = getQueryParams(query.queryKey);
    queryClient.setQueryData(query.queryKey, (oldData: unknown) =>
      updateNotificationPages(oldData, (notifications) => {
        if (params?.seen === false) {
          return [];
        }

        return notifications.map((item) =>
          item.seen
            ? item
            : { ...item, seen: true, readAt: item.readAt ?? timestamp },
        );
      }),
    );
  }
}

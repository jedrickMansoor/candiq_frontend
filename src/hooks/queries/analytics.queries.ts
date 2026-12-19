import { useQuery } from '@tanstack/react-query';
import { analyticsService } from '@/services/analytics.service';
import type { AdminAnalyticsDateRange } from '@/types/analytics.types';

export const useAdminAnalytics = (dateRange: AdminAnalyticsDateRange) => {
  return useQuery({
    queryKey: ['analytics', 'admin', dateRange],
    queryFn: () => analyticsService.getAdminAnalytics(dateRange),
  });
};

export const useHrAnalytics = (dateRange: AdminAnalyticsDateRange) => {
  return useQuery({
    queryKey: ['analytics', 'hr', dateRange],
    queryFn: () => analyticsService.getHrAnalytics(dateRange),
  });
};

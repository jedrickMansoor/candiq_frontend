import api from '@/lib/axios';
import type {
  AdminAnalyticsDateRange,
  AdminAnalyticsResponse,
  HrAnalyticsResponse,
} from '@/types/analytics.types';

export const analyticsService = {
  getAdminAnalytics: async (
    dateRange: AdminAnalyticsDateRange,
  ): Promise<AdminAnalyticsResponse> => {
    const { data } = await api.get('/analytics/admin', {
      params: { dateRange },
    });
    return data;
  },
  getHrAnalytics: async (
    dateRange: AdminAnalyticsDateRange,
  ): Promise<HrAnalyticsResponse> => {
    const { data } = await api.get('/analytics/hr', {
      params: { dateRange },
    });
    return data;
  },
};

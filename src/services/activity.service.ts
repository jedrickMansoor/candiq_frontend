import api from '@/lib/axios';
import type {
  ActivitiesResponse,
  ActivityQueryParams,
} from '@/types/activity.types';

export const activityService = {
  getActivities: async (
    params: ActivityQueryParams = {},
  ): Promise<ActivitiesResponse> => {
    const queryParams: ActivityQueryParams = {
      ...params,
      limit: params.limit ?? 4,
    };

    if (!queryParams.type) {
      delete queryParams.type;
    }

    const { data } = await api.get('/activities', { params: queryParams });
    return data;
  },
};

import api from '@/lib/axios';
import type {
  GoogleConnectResponse,
  GoogleFormPublishResponse,
  GoogleStatusResponse,
} from '@/types/google.types';

export const googleService = {
  getStatus: async (): Promise<GoogleStatusResponse> => {
    const { data } = await api.get('/google/status');
    return data;
  },

  getAuthorizationUrl: async (): Promise<GoogleConnectResponse> => {
    const { data } = await api.get('/google/connect');
    return data;
  },

  disconnect: async (): Promise<void> => {
    await api.delete('/google/disconnect');
  },

  publishJobForm: async (
    jobId: string,
  ): Promise<GoogleFormPublishResponse> => {
    const { data } = await api.post(`/jobs/${jobId}/google-form`, {});
    return data;
  },
};

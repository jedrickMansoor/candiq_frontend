import api from '@/lib/axios';
import type {
  ZoomConnectResponse,
  ZoomStatusResponse,
} from '@/types/zoom.types';

export const zoomService = {
  getStatus: async (): Promise<ZoomStatusResponse> => {
    const { data } = await api.get('/zoom/status');
    return data;
  },

  getAuthorizationUrl: async (): Promise<ZoomConnectResponse> => {
    const { data } = await api.get('/zoom/connect');
    return data;
  },

  disconnect: async (): Promise<void> => {
    await api.delete('/zoom/disconnect');
  },
};

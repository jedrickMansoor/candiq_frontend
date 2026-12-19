import { useQuery } from '@tanstack/react-query';
import { zoomService } from '@/services/zoom.service';

export const useZoomStatus = () =>
  useQuery({
    queryKey: ['zoom', 'status'],
    queryFn: zoomService.getStatus,
    staleTime: 0,
    refetchOnMount: 'always',
    retry: false,
  });

export const useZoomAuthorizationUrl = () =>
  useQuery({
    queryKey: ['zoom', 'authorization-url'],
    queryFn: zoomService.getAuthorizationUrl,
    enabled: false,
    retry: false,
  });

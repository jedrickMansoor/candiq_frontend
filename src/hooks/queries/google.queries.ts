import { useQuery } from '@tanstack/react-query';
import { googleService } from '@/services/google.service';

export const useGoogleStatus = () =>
  useQuery({
    queryKey: ['google', 'status'],
    queryFn: googleService.getStatus,
    staleTime: 0,
    refetchOnMount: 'always',
    retry: false,
  });

export const useGoogleAuthorizationUrl = () =>
  useQuery({
    queryKey: ['google', 'authorization-url'],
    queryFn: googleService.getAuthorizationUrl,
    enabled: false,
    retry: false,
  });

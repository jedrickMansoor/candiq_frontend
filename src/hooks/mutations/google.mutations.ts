import { useMutation, useQueryClient } from '@tanstack/react-query';
import { googleService } from '@/services/google.service';

export const useDisconnectGoogle = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => googleService.disconnect(),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['google'] });
    },
  });
};

export const usePublishJobGoogleForm = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (jobId: string) => googleService.publishJobForm(jobId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['jobs'] });
    },
  });
};

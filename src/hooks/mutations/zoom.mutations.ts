import { useMutation, useQueryClient } from '@tanstack/react-query';
import { zoomService } from '@/services/zoom.service';

export const useDisconnectZoom = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => zoomService.disconnect(),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['zoom'] });
    },
  });
};

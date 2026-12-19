import { useMutation, useQueryClient } from '@tanstack/react-query';
import { interviewService } from '@/services/interview.service';
import type { InterviewStatus } from '@/types/interview.types';

export const useUpdateInterviewStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: InterviewStatus }) =>
      interviewService.updateInterviewStatus(id, status),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['interviews'] });
    },
  });
};

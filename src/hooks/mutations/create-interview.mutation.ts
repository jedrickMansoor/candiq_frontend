import { useMutation, useQueryClient } from '@tanstack/react-query';
import { interviewService } from '@/services/interview.service';
import type { CreateInterviewPayload } from '@/types/interview.types';

export const useCreateInterview = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateInterviewPayload) =>
      interviewService.createInterview(payload),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['interviews'] }),
        queryClient.invalidateQueries({ queryKey: ['applicants'] }),
      ]);
    },
  });
};

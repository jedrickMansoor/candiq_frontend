import { useMutation, useQueryClient } from '@tanstack/react-query';
import { applicantService } from '@/services/applicant.service';
import type { ApplicantStatus, ImportApplicantPayload } from '@/types/applicant.types';

export const useImportApplicant = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: ImportApplicantPayload) =>
      applicantService.importApplicant(payload),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['applicants'] }),
        queryClient.invalidateQueries({ queryKey: ['analytics', 'admin'] }),
      ]);
    },
  });
};

export const useUpdateApplicantStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: ApplicantStatus }) =>
      applicantService.updateApplicantStatus(id, status),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['applicants'] }),
        queryClient.invalidateQueries({ queryKey: ['analytics', 'admin'] }),
      ]);
    },
  });
};

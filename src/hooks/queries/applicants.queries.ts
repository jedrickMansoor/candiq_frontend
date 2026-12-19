import { useQuery } from '@tanstack/react-query';
import { applicantService } from '@/services/applicant.service';
import type { ApplicantQueryParams } from '@/types/applicant.types';

export const useApplicants = (params: ApplicantQueryParams = {}) => {
  return useQuery({
    queryKey: ['applicants', params],
    queryFn: () => applicantService.getApplicants(params),
  });
};

export const useApplicantById = (id?: string | null) => {
  return useQuery({
    queryKey: ['applicants', id],
    queryFn: () => applicantService.getApplicantById(id as string),
    enabled: Boolean(id),
  });
};

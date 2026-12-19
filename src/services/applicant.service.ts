import api from '@/lib/axios';
import type {
  Applicant,
  ApplicantQueryParams,
  ApplicantStatus,
  ApplicantsResponse,
  ImportApplicantPayload,
} from '@/types/applicant.types';

export const applicantService = {
  getApplicants: async (
    params: ApplicantQueryParams = {},
  ): Promise<ApplicantsResponse> => {
    const { data } = await api.get('/applicants', { params });
    return data;
  },

  getApplicantById: async (id: string): Promise<Applicant> => {
    const { data } = await api.get(`/applicants/${id}`);
    return data.applicant ?? data;
  },

  updateApplicantStatus: async (
    id: string,
    status: ApplicantStatus,
  ): Promise<Applicant> => {
    const { data } = await api.patch(`/applicants/${id}/status`, { status });
    return data;
  },

  importApplicant: async (payload: ImportApplicantPayload): Promise<Applicant> => {
    const formData = new FormData();
    formData.append('job', payload.job);
    formData.append('cv', payload.cv);

    const { data } = await api.post('/applicants/import', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
  },
};

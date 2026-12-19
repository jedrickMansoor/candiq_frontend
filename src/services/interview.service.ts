import api from '@/lib/axios';
import type {
  Interview,
  InterviewQueryParams,
  InterviewStatus,
  InterviewsResponse,
  CreateInterviewPayload,
  InterviewDetailsResponse,
  InterviewStartUrlResponse,
  InterviewCountsResponse,
} from '@/types/interview.types';

export const interviewService = {
  getInterviewCounts: async (): Promise<InterviewCountsResponse> => {
    const { data } = await api.get('/interviews/counts');
    return data;
  },

  getInterviews: async (
    params: InterviewQueryParams = {},
  ): Promise<InterviewsResponse> => {
    const { data } = await api.get('/interviews', { params });
    return Array.isArray(data) ? { interviews: data } : data;
  },

  getInterviewById: async (id: string): Promise<InterviewDetailsResponse> => {
    const { data } = await api.get(`/interviews/${id}`);
    return data;
  },

  getInterviewStartUrl: async (id: string): Promise<InterviewStartUrlResponse> => {
    const { data } = await api.get(`/interviews/${id}/start-url`);
    return data;
  },

  updateInterviewStatus: async (
    id: string,
    status: InterviewStatus,
  ): Promise<Interview> => {
    const { data } = await api.patch(`/interviews/${id}/status`, { status });
    return data;
  },

  createInterview: async (payload: CreateInterviewPayload): Promise<Interview> => {
    const { data } = await api.post('/interviews', payload);
    return data;
  },
};

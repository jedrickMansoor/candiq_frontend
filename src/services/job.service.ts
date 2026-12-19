import api from '@/lib/axios';
import type {
  Job,
  CreateJobPayload,
  UpdateJobPayload,
  JobsResponse,
  JobStats,
  JobDetailsResponse,
  JobStatus,
  JobStatusCounts,
} from '@/types/job.types';

export interface JobsFilters {
  search?: string;
  status?: JobStatus;
}

export const jobService = {
  getJobs: async (
    page: number = 1,
    limit: number = 6,
    filters: JobsFilters = {},
  ): Promise<JobsResponse> => {
    const params: Record<string, string | number> = { page, limit };
    if (filters.search) params.search = filters.search;
    if (filters.status) params.status = filters.status;

    const { data } = await api.get('/jobs', { params });
    return data;
  },

  getJobStatusCounts: async (): Promise<JobStatusCounts> => {
    const { data } = await api.get('/jobs/status-counts');
    return data;
  },

  getJobById: async (id: string): Promise<JobDetailsResponse> => {
    const { data } = await api.get(`/jobs/${id}`);
    return data;
  },

  getJobStats: async (): Promise<JobStats> => {
    const { data } = await api.get('/jobs/stats');
    return data;
  },

  createJob: async (
    payload: CreateJobPayload
  ): Promise<Job> => {
    const { data } = await api.post('/jobs', payload);
    return data.job ?? data;
  },

  updateJob: async (
    id: string,
    payload: UpdateJobPayload
  ): Promise<Job> => {
    const { data } = await api.patch(`/jobs/${id}`, payload);
    return data;
  },

  updateJobStatus: async (id: string, status: JobStatus): Promise<void> => {
    await api.patch(`/jobs/${id}/status`, { status });
  },

  deleteJob: async (id: string): Promise<void> => {
    await api.delete(`/jobs/${id}`);
  },
};

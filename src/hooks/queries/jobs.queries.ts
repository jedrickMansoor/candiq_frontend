import { useQuery } from '@tanstack/react-query';
import { jobService, type JobsFilters } from '@/services/job.service';

export const useJobs = (
  page: number = 1,
  limit: number = 6,
  filters: JobsFilters = {},
) => {
  return useQuery({
    queryKey: ['jobs', page, limit, filters],
    queryFn: () => jobService.getJobs(page, limit, filters),
  });
};

export const useJobById = (id: string) => {
  return useQuery({
    queryKey: ['jobs', id],
    queryFn: () => jobService.getJobById(id),
    enabled: !!id,
  });
};

export const useJobStats = () => {
  return useQuery({
    queryKey: ['jobStats'],
    queryFn: jobService.getJobStats,
  });
};

export const useJobStatusCounts = () => {
  return useQuery({
    queryKey: ['jobStatusCounts'],
    queryFn: jobService.getJobStatusCounts,
  });
};

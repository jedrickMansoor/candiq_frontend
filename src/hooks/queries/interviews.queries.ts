import { useQuery } from '@tanstack/react-query';
import { interviewService } from '@/services/interview.service';
import type { InterviewQueryParams } from '@/types/interview.types';

export const useInterviews = (params: InterviewQueryParams = {}) =>
  useQuery({
    queryKey: ['interviews', params],
    queryFn: () => interviewService.getInterviews(params),
  });

export const useInterviewCounts = () =>
  useQuery({
    queryKey: ['interviews', 'counts'],
    queryFn: interviewService.getInterviewCounts,
  });

export const useInterviewById = (id: string) =>
  useQuery({
    queryKey: ['interviews', id],
    queryFn: () => interviewService.getInterviewById(id),
    enabled: Boolean(id),
  });

export const useInterviewStartUrl = (id: string) =>
  useQuery({
    queryKey: ['interviews', id, 'start-url'],
    queryFn: () => interviewService.getInterviewStartUrl(id),
    enabled: false,
    retry: false,
  });

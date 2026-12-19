import type { User } from '@/types/auth.types';

export interface ApplicantAIAnalysis {
  summary: string;
  skills: string[];
  experience: string;
}

export interface ApplicantMatching {
  score: number;
  matchingSkills: string[];
  missingSkills: string[];
  explanation: string;
}

export type ApplicantStatus =
  | 'pending'
  | 'under_review'
  | 'shortlisted'
  | 'interview_scheduled'
  | 'interviewed'
  | 'selected'
  | 'rejected'
  | 'withdrawn';

export type ApplicantSort = 'createdAt' | 'score';

export interface ApplicantQueryParams {
  search?: string;
  jobId?: string;
  status?: ApplicantStatus;
  sort?: ApplicantSort;
  page?: number;
  limit?: number;
}

export interface ImportApplicantPayload {
  job: string;
  cv: File;
}

export interface Applicant {
  _id: string;
  applicant: User;
  job: {
    _id: string;
    title: string;
  };
  applicantName?: string;
  ApplicantName?: string;
  email?: string;
  phone?: string;
  experience?: string;
  status: ApplicantStatus;
  score?: number;
  createdAt: string;
  aiAnalysis: ApplicantAIAnalysis;
  matching: ApplicantMatching;
}

export interface ApplicantsResponse {
  applicants: Applicant[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

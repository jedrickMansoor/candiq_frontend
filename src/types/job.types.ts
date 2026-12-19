import { Types } from 'mongoose';
import type { GoogleFormDetails } from '@/types/google.types';

export type EmploymentType =
  | 'full-time'
  | 'part-time'
  | 'contract'
  | 'internship'
  | 'remote';

export type JobStatus = 'draft' | 'published' | 'closed';

export interface IJob {
  _id?: Types.ObjectId;

  title: string;
  description: string;
  summary?: string | null;

  requirements: string[];
  responsibilities: string[];

  department: string;
  employmentType: EmploymentType;
  location: string;

  salary?: {
    min?: number;
    max?: number;
    currency: string;
  };

  experience?: {
    min: number;
    max?: number;
  };

  skills: string[];

  vacancies: number;
  deadline: Date;

  status: JobStatus;

  createdBy: Types.ObjectId;

  createdAt?: Date;
  updatedAt?: Date;
  questions?: JobQuestionDetails[];
  googleForm?: GoogleFormDetails | null;
}

export type Job = IJob;

export interface JobQuestionDetails {
  _id: string;
  job: string;
  question: string;
  type: JobQuestionType;
  options: string[];
  required: boolean;
  order: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface JobDetailsResponse {
  job: Job;
}

export type CreateJobPayload = Omit<
  IJob,
  '_id' | 'createdAt' | 'updatedAt' | 'createdBy' | 'status'
> & { status?: JobStatus };

export type UpdateJobPayload = Partial<CreateJobPayload>;

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface JobsResponse {
  jobs: Job[];
  pagination: Pagination;
}

export interface JobStats {
  totalJobs: number;
  publishedJobs: number;
  closedJobs: number;
  total_applicants: number;
}

export type JobStatusCounts = Record<JobStatus, number>;

export type JobQuestionType =
  | 'text'
  | 'textarea'
  | 'number'
  | 'select'
  | 'boolean';

export interface IJobQuestion {
  _id?: Types.ObjectId;

  job: Types.ObjectId;

  question: string;

  type: JobQuestionType;

  options: string[];

  required: boolean;

  order: number;

  createdAt?: Date;
  updatedAt?: Date;
}

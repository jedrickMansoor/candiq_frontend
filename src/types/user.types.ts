import type { EmploymentStatus, User } from '@/types/auth.types';
import type { EmploymentType } from '@/types/job.types';

export type HrDepartment = 'Human Resources' | 'Recruitment';

export type HrDesignation =
  | 'HR Manager'
  | 'HR Executive'
  | 'Recruitment Officer'
  | 'Talent Acquisition Specialist';

export interface CreateHrEmployeePayload {
  email: string;
  fullName: string;
  department: HrDepartment;
  designation: HrDesignation;
  employmentType: EmploymentType;
  joiningDate: string;
  salary: number;
}

export type UpdateHrEmploymentPayload = {
  userId: string;
  employmentStatus?: EmploymentStatus;
  department?: string;
  designation?: string;
  employmentType?: EmploymentType;
  joiningDate?: string;
  salary?: number;
};

export interface UserQueryParams {
  role?: User['role'];
  employmentType?: EmploymentType;
  search?: string;
  page?: number;
  limit?: number;
}

export interface ProfileDetails {
  _id?: string;
  userId?: string;
  fullName: string | null;
  profilePicture: string | null;
  cv: string | { url?: string | null; publicId?: string | null; originalName?: string | null } | null;
  summary: string | null;
  gender: string | null;
  birthday: string | null;
  address: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface UserProfileResponse {
  message?: string;
  profile: ProfileDetails;
}

export interface ProfilePictureResponse {
  profilePicture: string | null;
}

export interface UserCvResponse {
  cv: {
    url?: string | null;
    publicId?: string | null;
    originalName?: string | null;
  } | null;
}

export interface UpdateUserProfilePayload {
  fullName: string;
  summary: string;
  gender: string;
  birthday: string;
  address: string;
}

export interface UsersResponse {
  users: User[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

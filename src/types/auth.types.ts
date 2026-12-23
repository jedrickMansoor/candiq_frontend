export interface UserProfile {
  _id?: string;
  userId?: string;
  fullName: string | null;
  profilePicture: string | null;
  cv?:
    | string
    | {
        url?: string | null;
        publicId?: string | null;
        originalName?: string | null;
      }
    | null;
  summary: string | null;
  gender: string | null;
  birthday: string | null;
  address: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export type EmploymentStatus = 'active' | 'on-leave' | 'terminated';

export interface UserEmployment {
  _id?: string;
  department: string;
  designation: string;
  employmentType: string;
  joiningDate: string;
  salary?: number | null;
  employmentStatus: EmploymentStatus;
  createdAt?: string;
}

export interface User {
  id?: string;
  _id?: string;
  email: string;
  role: 'admin' | 'hr' | 'user';
  profile: UserProfile;
  employment?: UserEmployment | null;
  hasMessage?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  email: string;
  password: string;
}

export interface ChangePasswordPayload {
  oldPassword: string;
  newPassword: string;
}

export interface ForgotPasswordPayload {
  email: string;
  authenticatedAndForgot?: boolean;
}

export interface ForgotPasswordResponse {
  verificationId: string;
}

export interface VerifyOtpPayload {
  verificationId: string;
  otp: string;
}

export interface OtpPasswordChangePayload {
  email: string;
  newPassword: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

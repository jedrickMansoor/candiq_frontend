import api from '@/lib/axios';
import type {
  LoginPayload,
  RegisterPayload,
  AuthResponse,
  ChangePasswordPayload,
  ForgotPasswordPayload,
  ForgotPasswordResponse,
  OtpPasswordChangePayload,
  VerifyOtpPayload,
} from '@/types/auth.types';

export const authService = {
  login: async (payload: LoginPayload): Promise<AuthResponse> => {
    const { data } = await api.post('/auth/login', payload);
    return data;
  },

  register: async (payload: RegisterPayload): Promise<AuthResponse> => {
    const { data } = await api.post('/auth/register', payload);
    return data;
  },

  logout: async (): Promise<void> => {
    await api.post('/auth/logout');
  },

  getCurrentUser: async () => {
    const { data } = await api.get('/auth/me');
    return data;
  },

  changePassword: async (payload: ChangePasswordPayload): Promise<void> => {
    await api.post('/auth/change-password', payload);
  },

  forgotPassword: async (payload: ForgotPasswordPayload): Promise<ForgotPasswordResponse> => {
    const { data } = await api.post('/auth/forgot-password', payload);
    return data;
  },

  otpPasswordChange: async (payload: OtpPasswordChangePayload): Promise<void> => {
    await api.post('/auth/otp-password-change', payload);
  },

  verifyOtp: async (payload: VerifyOtpPayload): Promise<void> => {
    await api.post('/auth/verify-otp', payload);
  },
};

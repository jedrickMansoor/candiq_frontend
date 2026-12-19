import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { authService } from '@/services/auth.service';
import { useSocket } from '@/hooks/socket/useSocket';
import { useAuthStore } from '@/stores/ui/authStore';
import type {
  ChangePasswordPayload,
  ForgotPasswordPayload,
  LoginPayload,
  OtpPasswordChangePayload,
  RegisterPayload,
  VerifyOtpPayload,
} from '@/types/auth.types';

export const useLogin = () => {
  return useMutation({
    mutationFn: (payload: LoginPayload) => authService.login(payload),
  });
};

export const useRegister = () => {
  return useMutation({
    mutationFn: (payload: RegisterPayload) => authService.register(payload),
  });
};

export const useChangePassword = () =>
  useMutation({
    mutationFn: (payload: ChangePasswordPayload) => authService.changePassword(payload),
  });

export const useForgotPassword = () =>
  useMutation({
    mutationFn: (payload: ForgotPasswordPayload) => authService.forgotPassword(payload),
  });

export const useOtpPasswordChange = () =>
  useMutation({
    mutationFn: (payload: OtpPasswordChangePayload) => authService.otpPasswordChange(payload),
  });

export const useVerifyOtp = () =>
  useMutation({
    mutationFn: (payload: VerifyOtpPayload) => authService.verifyOtp(payload),
  });

export const useLogout = () => {
  return useMutation({
    mutationFn: () => authService.logout(),
  });
};

export const useLogoutAction = () => {
  const logoutMutation = useLogout();
  const queryClient = useQueryClient();
  const router = useRouter();
  const { socket } = useSocket();
  const clearAuth = useAuthStore((state) => state.logout);

  const logout = async () => {
    try {
      await logoutMutation.mutateAsync();
    } catch (error) {
      console.error('Logout request failed:', error);
    } finally {
      socket?.disconnect();
      await queryClient.cancelQueries();
      await queryClient.invalidateQueries({ refetchType: 'none' });
      queryClient.clear();
      clearAuth();
      router.replace('/login');
    }
  };

  return { logout, isPending: logoutMutation.isPending };
};

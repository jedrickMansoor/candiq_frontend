import { useMutation, useQueryClient } from '@tanstack/react-query';
import { userService } from '@/services/user.service';
import type { UpdateUserProfilePayload } from '@/types/user.types';
import { useAuthStore } from '@/stores/ui/authStore';
import type { User } from '@/types/auth.types';

export const useUpdateUserRole = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, role }: { id: string; role: User['role'] }) =>
      userService.updateUserRole(id, role),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });
};

export const useUpdateUserProfile = () => {
  const queryClient = useQueryClient();
  const updateUserProfile = useAuthStore((state) => state.updateUserProfile);
  return useMutation({
    mutationFn: (payload: UpdateUserProfilePayload) => userService.updateProfile(payload),
    onSuccess: async (response) => {
      updateUserProfile(response.profile);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['users', 'profile'] }),
        queryClient.invalidateQueries({ queryKey: ['users'] }),
      ]);
    },
  });
};

export const useUpdateProfilePicture = () => {
  const queryClient = useQueryClient();
  const updateUserProfile = useAuthStore((state) => state.updateUserProfile);
  return useMutation({
    mutationFn: (file: File) => userService.updateProfilePicture(file),
    onSuccess: async (response) => {
      updateUserProfile(response.profile);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['users', 'profile-picture'] }),
        queryClient.invalidateQueries({ queryKey: ['users', 'profile'] }),
      ]);
    },
  });
};

export const useUpdateUserCv = () => {
  const queryClient = useQueryClient();
  const updateUserProfile = useAuthStore((state) => state.updateUserProfile);
  return useMutation({
    mutationFn: (file: File) => userService.updateCv(file),
    onSuccess: async (response) => {
      updateUserProfile(response.profile);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['users', 'cv'] }),
        queryClient.invalidateQueries({ queryKey: ['users', 'profile'] }),
      ]);
    },
  });
};

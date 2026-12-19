import { useQuery } from '@tanstack/react-query';
import { userService } from '@/services/user.service';
import type { UserQueryParams } from '@/types/user.types';

export const useUsers = (params: UserQueryParams = {}) => {
  return useQuery({
    queryKey: ['users', params],
    queryFn: () => userService.getUsers(params),
  });
};

export const useUserById = (id: string) => {
  return useQuery({
    queryKey: ['users', id],
    queryFn: () => userService.getUserById(id),
    enabled: Boolean(id),
  });
};

export const useUserProfile = () =>
  useQuery({
    queryKey: ['users', 'profile'],
    queryFn: userService.getProfile,
  });

export const useProfilePicture = () =>
  useQuery({
    queryKey: ['users', 'profile-picture'],
    queryFn: userService.getProfilePicture,
  });

export const useUserCv = () =>
  useQuery({
    queryKey: ['users', 'cv'],
    queryFn: userService.getCv,
  });

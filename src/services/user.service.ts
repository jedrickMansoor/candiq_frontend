import api from '@/lib/axios';
import type { User } from '@/types/auth.types';
import type {
  ProfilePictureResponse,
  UpdateUserProfilePayload,
  UserCvResponse,
  UserProfileResponse,
  UserQueryParams,
  UsersResponse,
} from '@/types/user.types';

export const userService = {
  getUsers: async (params: UserQueryParams = {}): Promise<UsersResponse> => {
    const { data } = await api.get('/users', { params });
    return data;
  },

  getUserById: async (id: string): Promise<User> => {
    const { data } = await api.get(`/users/${id}`);
    return data.user ?? data;
  },

  updateUserRole: async (id: string, role: User['role']): Promise<void> => {
    await api.patch(`/users/${id}/role`, { role });
  },

  getProfile: async (): Promise<UserProfileResponse> => {
    const { data } = await api.get('/users/profile');
    return data;
  },

  updateProfile: async (
    payload: UpdateUserProfilePayload,
  ): Promise<UserProfileResponse> => {
    const { data } = await api.patch('/users/profile', payload);
    return data;
  },

  getProfilePicture: async (): Promise<ProfilePictureResponse> => {
    const { data } = await api.get('/users/profile-picture');
    return data;
  },

  updateProfilePicture: async (file: File): Promise<UserProfileResponse> => {
    const body = new FormData();
    body.append('profilePicture', file);
    const { data } = await api.patch('/users/profile-picture', body, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
  },

  getCv: async (): Promise<UserCvResponse> => {
    const { data } = await api.get('/users/cv');
    return data;
  },

  updateCv: async (file: File): Promise<UserProfileResponse> => {
    const body = new FormData();
    body.append('cv', file);
    const { data } = await api.patch('/users/profile/cv', body, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
  },
};

import { useQuery } from '@tanstack/react-query';
import { authService } from '@/services/auth.service';
import type { User } from '@/types/auth.types';

type CallbackUser = Partial<User> & {
  fullName?: string | null;
  profilePicture?: string | null;
};

function normalizeUser(payload: unknown): User | null {
  const body =
    payload && typeof payload === 'object' && 'data' in payload
      ? (payload as { data: unknown }).data
      : payload;
  const raw = body as ({ user?: CallbackUser } & CallbackUser) | null;
  const rawUser = raw?.user ?? raw;

  if (!rawUser) return null;

  const id = rawUser.id ?? rawUser._id ?? rawUser.profile?.userId;
  if (!id || !rawUser.email || !rawUser.role) return null;

  return {
    ...rawUser,
    id,
    email: rawUser.email,
    role: rawUser.role,
    profile: rawUser.profile ?? {
      fullName: rawUser.fullName ?? null,
      profilePicture: rawUser.profilePicture ?? null,
      summary: null,
    },
  } as User;
}

export const useCurrentUser = (enabled: boolean) => {
  return useQuery({
    queryKey: ['auth', 'me'],
    queryFn: async () => {
      const user = normalizeUser(await authService.getCurrentUser());
      if (!user) {
        throw new Error('The authenticated user response is incomplete.');
      }
      return user;
    },
    enabled,
    staleTime: 5 * 60 * 1000,
    retry: 2,
    retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 5000),
  });
};

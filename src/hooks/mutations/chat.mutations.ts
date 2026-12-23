import { useMutation, useQueryClient } from '@tanstack/react-query';
import { chatService } from '@/services/chat.service';
import type {
  CreateConversationPayload,
  DeleteMessagePayload,
  SendMessagePayload,
  UpdateConversationSettingsPayload,
  UpdateMessagePayload,
} from '@/types/chat.types';
import type { UsersResponse } from '@/types/user.types';

export const useCreateConversation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateConversationPayload) =>
      chatService.createConversation(payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ['chat', 'conversations'],
      });
    },
  });
};

export const useSendMessage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: SendMessagePayload) =>
      chatService.sendMessage(payload),
    onSuccess: async (_response, payload) => {
      const matchingUserQueries = queryClient
        .getQueryCache()
        .findAll({ queryKey: ['users'] });

      for (const query of matchingUserQueries) {
        queryClient.setQueryData(query.queryKey, (oldData: unknown) => {
          if (
            !oldData ||
            typeof oldData !== 'object' ||
            !Array.isArray((oldData as UsersResponse).users)
          ) {
            return oldData;
          }

          const data = oldData as UsersResponse;
          return {
            ...data,
            users: data.users.map((user) =>
              (user._id ?? user.id) === payload.recipientId
                ? { ...user, hasMessage: true }
                : user,
            ),
          };
        });
      }

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ['chat', 'conversations'],
        }),
        queryClient.invalidateQueries({
          queryKey: ['chat', 'conversation'],
        }),
        queryClient.invalidateQueries({
          queryKey: ['users'],
        }),
      ]);
    },
  });
};

export const useReadAllConversationMessages = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) =>
      chatService.readAllConversationMessages(id),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ['chat', 'conversations'],
        }),
        queryClient.invalidateQueries({
          queryKey: ['chat', 'conversation'],
        }),
      ]);
    },
  });
};

export const useDeleteMessage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: DeleteMessagePayload }) =>
      chatService.deleteMessage(id, payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ['chat', 'conversation'],
      });
    },
  });
};

export const useUpdateConversationSettings = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: UpdateConversationSettingsPayload;
    }) => chatService.updateConversationSettings(id, payload),
    onSuccess: async (_response, { id }) => {
      await queryClient.invalidateQueries({
        queryKey: ['chat', 'conversation', id],
      });
    },
  });
};

export const useUpdateMessage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: UpdateMessagePayload }) =>
      chatService.updateMessage(id, payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ['chat', 'conversation'],
      });
    },
  });
};

import { useQuery } from '@tanstack/react-query';
import { chatService } from '@/services/chat.service';
import type { ConversationQueryParams } from '@/types/chat.types';

export const useConversations = (
  params: ConversationQueryParams = {},
) =>
  useQuery({
    queryKey: ['chat', 'conversations', params],
    queryFn: () => chatService.getConversations(params),
  });

export const useConversation = (
  id: string | null,
  params: ConversationQueryParams = {},
) =>
  useQuery({
    queryKey: ['chat', 'conversation', id, params],
    queryFn: () => chatService.getConversation(id as string, params),
    enabled: Boolean(id),
  });

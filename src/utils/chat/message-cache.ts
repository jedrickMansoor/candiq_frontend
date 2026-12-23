import type { QueryClient } from '@tanstack/react-query';
import type {
  ChatMessage,
  Conversation,
  ConversationDetailsResponse,
  ConversationsResponse,
} from '@/types/chat.types';

function isConversationDetails(
  value: unknown,
): value is ConversationDetailsResponse {
  return Boolean(
    value &&
      typeof value === 'object' &&
      Array.isArray((value as ConversationDetailsResponse).messages),
  );
}

function isConversationsResponse(
  value: unknown,
): value is ConversationsResponse {
  return Boolean(
    value &&
      typeof value === 'object' &&
      Array.isArray((value as ConversationsResponse).conversations),
  );
}

function updateConversation(
  conversation: Conversation,
  message: ChatMessage,
): Conversation {
  return {
    ...conversation,
    lastMessage: {
      id: message._id,
      content: message.content,
      mine: false,
    },
    lastMessageAt: message.createdAt,
    lastActivityAt: message.createdAt,
    updatedAt: message.updatedAt,
    unreadMessageCount: (conversation.unreadMessageCount ?? 0) + 1,
  };
}

export function addMessagetoCache(
  queryClient: QueryClient,
  message: ChatMessage,
) {
  const conversationQueries = queryClient.getQueryCache().findAll({
    queryKey: ['chat', 'conversation', message.conversationId],
  });

  for (const query of conversationQueries) {
    queryClient.setQueryData(query.queryKey, (oldData: unknown) => {
      if (!isConversationDetails(oldData)) return oldData;
      if (oldData.messages.some((item) => item._id === message._id)) {
        return oldData;
      }

      return {
        ...oldData,
        conversation: updateConversation(oldData.conversation, message),
        messages: [message, ...oldData.messages],
      };
    });
  }

  const conversationListQueries = queryClient.getQueryCache().findAll({
    queryKey: ['chat', 'conversations'],
  });

  for (const query of conversationListQueries) {
    queryClient.setQueryData(query.queryKey, (oldData: unknown) => {
      if (!isConversationsResponse(oldData)) return oldData;

      const conversationIndex = oldData.conversations.findIndex(
        (conversation) => conversation._id === message.conversationId,
      );
      if (conversationIndex === -1) return oldData;

      const conversation = updateConversation(
        oldData.conversations[conversationIndex],
        message,
      );
      const conversations = [...oldData.conversations];
      conversations.splice(conversationIndex, 1);

      return {
        ...oldData,
        conversations: [conversation, ...conversations],
      };
    });
  }
}

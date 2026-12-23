import api from '@/lib/axios';
import type {
  ConversationDetailsResponse,
  ConversationQueryParams,
  ConversationsResponse,
  CreateConversationPayload,
  CreateConversationResponse,
  DeleteMessagePayload,
  DeleteMessageResponse,
  ReadAllConversationMessagesResponse,
  SendMessagePayload,
  SendMessageResponse,
  UpdateConversationSettingsPayload,
  UpdateConversationSettingsResponse,
  UpdateMessagePayload,
  UpdateMessageResponse,
} from '@/types/chat.types';

export const chatService = {
  createConversation: async (
    payload: CreateConversationPayload,
  ): Promise<CreateConversationResponse> => {
    const { data } = await api.post('/chat/conversations', payload);
    return data;
  },

  getConversations: async (
    params: ConversationQueryParams = {},
  ): Promise<ConversationsResponse> => {
    const { data } = await api.get('/chat/conversations', { params });
    return data;
  },

  getConversation: async (
    id: string,
    params: ConversationQueryParams = {},
  ): Promise<ConversationDetailsResponse> => {
    const { data } = await api.get(`/chat/conversations/${id}`, { params });
    return data;
  },

  readAllConversationMessages: async (
    id: string,
  ): Promise<ReadAllConversationMessagesResponse> => {
    const { data } = await api.patch(
      `/chat/conversations/${id}/read-all`,
    );
    return data;
  },

  sendMessage: async (
    payload: SendMessagePayload,
  ): Promise<SendMessageResponse> => {
    const { data } = await api.post('/chat/messages', payload);
    return data;
  },

  deleteMessage: async (
    id: string,
    payload: DeleteMessagePayload,
  ): Promise<DeleteMessageResponse> => {
    const { data } = await api.delete(`/chat/messages/${id}`, { data: payload });
    return data;
  },

  updateConversationSettings: async (
    id: string,
    payload: UpdateConversationSettingsPayload,
  ): Promise<UpdateConversationSettingsResponse> => {
    const { data } = await api.patch(
      `/chat/conversations/${id}/settings`,
      payload,
    );
    return data;
  },

  updateMessage: async (
    id: string,
    payload: UpdateMessagePayload,
  ): Promise<UpdateMessageResponse> => {
    const { data } = await api.patch(`/chat/messages/${id}`, payload);
    return data;
  },
};

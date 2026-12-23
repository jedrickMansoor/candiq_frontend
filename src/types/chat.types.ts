export type ConversationType = 'private' | 'group';

export type MessagingPermission = 'all' | 'only_admins';

export type MessageDeleteScope = 'for_me' | 'for_all';

export interface ConversationParticipant {
  id: string;
  profile: {
    fullName: string | null;
    profilePicture: string | null;
  };
}

export interface ConversationLastMessage {
  id: string;
  content: string;
  mine: boolean;
}

export interface Conversation {
  _id: string;
  type: ConversationType;
  participants: ConversationParticipant[];
  groupName: string | null;
  groupAvatar: string | null;
  groupAdmins: string[];
  createdBy: string;
  lastMessage: ConversationLastMessage | null;
  lastMessageAt?: string | null;
  lastActivityAt?: string | null;
  clearedFor: string[];
  createdAt: string;
  updatedAt: string;
  unreadMessageCount?: number;
}

export interface ConversationSettings {
  _id: string;
  conversationId: string;
  restrictedUsers: string[];
  blockedUsers: string[];
  admins: string[];
  messagingPermission: MessagingPermission;
  createdAt: string;
  updatedAt: string;
}

export interface ChatMessage {
  _id: string;
  conversationId: string;
  senderId: string;
  content: string;
  type: 'text';
  attachments: string[];
  readBy: string[];
  deleteFor: string[];
  repliedTo?: string | null;
  replyTo?: string | null;
  isEdited: boolean;
  editedAt: string | null;
  isDeleted?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ConversationQueryParams {
  page?: number;
  limit?: number;
}

export interface ConversationsResponse {
  conversations: Conversation[];
  pagination: Pagination;
}

export interface ConversationDetailsResponse {
  conversation: Conversation;
  settings: ConversationSettings;
  messages: ChatMessage[];
}

export interface CreateConversationPayload {
  type: ConversationType;
  participants: string[];
  groupName?: string;
  groupAvatar?: string;
}

export interface CreateConversationResponse {
  conversation: Conversation;
  message?: string;
}

export interface SendMessagePayload {
  recipientId: string;
  content: string;
  attachments?: string[];
  repliedTo?: string;
}

export interface SendMessageResponse {
  message?: ChatMessage;
  conversation?: Conversation;
  success?: boolean;
}

export interface DeleteMessagePayload {
  scope: MessageDeleteScope;
}

export interface DeleteMessageResponse {
  message: string;
}

export interface ReadAllConversationMessagesResponse {
  message: string;
}

export interface UpdateConversationSettingsPayload {
  restrictedUsers?: string[];
  blockedUsers?: string[];
  admins?: string[];
  messagingPermission?: MessagingPermission;
}

export interface UpdateConversationSettingsResponse {
  settings: ConversationSettings;
  message?: string;
}

export interface UpdateMessagePayload {
  content: string;
  type?: 'text';
  attachments?: string[];
}

export interface UpdateMessageResponse {
  message: ChatMessage;
}

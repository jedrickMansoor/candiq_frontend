"use client";

import { Search } from "lucide-react";
import { cn } from "cn";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { SkeletonAvatar } from "@/components/common/skeleton-avatar";
import type { Conversation } from "@/types/chat.types";

interface ChatSidebarProps {
  conversations: Conversation[];
  activeConversationId: string | null;
  isPending: boolean;
  isError: boolean;
  onSelectConversation: (id: string) => void;
  className?: string;
}

export const getConversationName = (conversation: Conversation) => {
  if (conversation.type === "group") {
    return conversation.groupName || "Group chat";
  }

  return conversation.participants[0]?.profile.fullName || "Chat";
};

export const getConversationAvatar = (conversation: Conversation) =>
  conversation.type === "group"
    ? conversation.groupAvatar
    : conversation.participants[0]?.profile.profilePicture;

const formatConversationTime = (date: string | null) => {
  if (!date) return "";

  const parsedDate = new Date(date);
  if (Number.isNaN(parsedDate.getTime())) return "";

  return new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit",
  }).format(parsedDate);
};

export function ChatSidebar({
  conversations,
  activeConversationId,
  isPending,
  isError,
  onSelectConversation,
  className,
}: ChatSidebarProps) {
  return (
    <aside
      className={cn(
        "h-full min-h-0 overflow-y-auto border-b border-border-default [scrollbar-color:var(--surface-active)_var(--surface-card)] [&::-webkit-scrollbar-track]:bg-surface-card [&::-webkit-scrollbar-thumb]:bg-surface-active lg:border-r lg:border-b-0",
        className,
      )}
    >
      <div className="border-b border-border-default p-4">
        <h1 className="text-lg font-semibold text-text-primary">Messages</h1>
        <div className="mt-3 flex items-center gap-2 rounded-lg bg-surface-muted px-3 py-2 text-text-muted">
          <Search aria-hidden="true" className="size-4" />
          <span className="text-sm">Search chats</span>
        </div>
      </div>
      <div className="p-2">
        {isPending &&
          Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="p-3" aria-hidden="true">
              <SkeletonAvatar
                avatarClassName="size-10"
                nameClassName="h-4 w-32"
                subClassName="h-3 w-44"
                gapClassName="gap-3"
              />
            </div>
          ))}
        {isError && (
          <p className="p-3 text-sm text-destructive">
            Could not load chats.
          </p>
        )}
        {!isPending && !isError && conversations.length === 0 && (
          <p className="p-3 text-sm text-text-muted">
            No conversations yet.
          </p>
        )}
        {conversations.map((conversation) => (
          <button
            key={conversation._id}
            type="button"
            onClick={() => onSelectConversation(conversation._id)}
            className={`flex w-full items-center gap-3 rounded-lg p-3 text-left transition-colors ${
              activeConversationId === conversation._id
                ? "bg-primary/10"
                : "hover:bg-surface-muted"
            }`}
          >
            <Avatar>
              <AvatarImage
                src={getConversationAvatar(conversation) ?? undefined}
                alt={getConversationName(conversation)}
              />
              <AvatarFallback>
                {getConversationName(conversation).slice(0, 1)}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="truncate text-sm font-medium text-text-primary">
                  {getConversationName(conversation)}
                </p>
                <span className="text-xs text-text-muted">
                  {formatConversationTime(
                    conversation.lastActivityAt ??
                      conversation.lastMessageAt ??
                      null,
                  )}
                </span>
              </div>
              <p
                className={`mt-1 truncate text-xs ${
                  (conversation.unreadMessageCount ?? 0) > 1
                    ? "font-semibold text-text-primary"
                    : "text-text-muted"
                }`}
              >
                {conversation.lastMessage
                  ? `${conversation.lastMessage.mine ? "Me: " : ""}${conversation.lastMessage.content}`
                  : "Start a conversation"}
              </p>
            </div>
            {(conversation.unreadMessageCount ?? 0) > 0 && (
              <span className="inline-flex size-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                {conversation.unreadMessageCount}
              </span>
            )}
          </button>
        ))}
      </div>
    </aside>
  );
}

"use client";

import { FormEvent, use, useEffect, useRef, useState } from "react";
import { ChevronLeft, Clock3, LoaderCircle, Send } from "lucide-react";
import { useRouter } from "next/navigation";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import {
  Bubble,
  BubbleContent,
} from "@/components/ui/bubble";
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
} from "@/components/ui/message";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/stores/ui/authStore";
import PageBreadcrumb from "@/components/common/page-breadcrumb";
import { useConversation, useConversations } from "@/hooks/queries/chat.queries";
import {
  useReadAllConversationMessages,
  useSendMessage,
} from "@/hooks/mutations/chat.mutations";
import {
  ChatSidebar,
  getConversationAvatar,
  getConversationName,
} from "@/components/chat/chat-sidebar";

const formatConversationTime = (date: string | null) => {
  if (!date) return "";

  const parsedDate = new Date(date);
  if (Number.isNaN(parsedDate.getTime())) return "";

  return new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit",
  }).format(parsedDate);
};

export default function ChatPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [draft, setDraft] = useState("");
  const [pendingMessage, setPendingMessage] = useState<{
    content: string;
    createdAt: string;
  } | null>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const role = useAuthStore((state) => state.user?.role);
  const currentUserId = useAuthStore(
    (state) => state.user?.id ?? state.user?._id,
  );
  const currentUserProfile = useAuthStore((state) => state.user?.profile);
  const conversationsQuery = useConversations({ page: 1, limit: 30 });
  const conversations = conversationsQuery.data?.conversations ?? [];
  const activeConversationId = id;
  const conversationQuery = useConversation(activeConversationId, {
    page: 1,
    limit: 30,
  });
  const sendMessage = useSendMessage();
  const { mutate: readAllConversationMessages } =
    useReadAllConversationMessages();
  const activeConversation = conversationQuery.data?.conversation;
  const activeParticipant = activeConversation?.participants.find(
    (participant) => participant.id !== currentUserId,
  ) ?? activeConversation?.participants[0];
  const dashboardHref =
    role === "admin"
      ? "/admin/dashboard"
      : role === "hr"
        ? "/hr/dashboard"
        : "/dashboard";

  useEffect(() => {
    const container = messagesContainerRef.current;
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [
    conversationQuery.data?.messages,
    pendingMessage,
    activeConversationId,
  ]);

  useEffect(() => {
    if (activeConversationId) {
      readAllConversationMessages(activeConversationId);
    }
  }, [activeConversationId, readAllConversationMessages]);

  const handleSend = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const content = draft.trim();

    if (!content || !activeParticipant) return;

    setPendingMessage({
      content,
      createdAt: new Date().toISOString(),
    });

    sendMessage.mutate(
      {
        recipientId: activeParticipant.id,
        content,
        attachments: [],
      },
      {
        onSuccess: () => {
          setPendingMessage(null);
          setDraft("");
        },
        onError: () => setPendingMessage(null),
      },
    );
  };

  return (
    <main className="flex h-dvh flex-col overflow-hidden bg-surface-muted p-0 lg:p-8">
      <div className="mx-auto flex min-h-0 w-full flex-1 flex-col overflow-hidden">
        <div className="hidden lg:block">
          <PageBreadcrumb
            items={[
              { label: "Dashboard", href: dashboardHref },
              { label: "Chat" },
            ]}
          />
        </div>

        <section className="mt-0 grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)] overflow-hidden rounded-none border-0 border-border-default bg-surface-card lg:mt-6 lg:grid-cols-[280px_1fr] lg:grid-rows-none lg:rounded-xl lg:border">
          <ChatSidebar
            conversations={conversations}
            activeConversationId={activeConversationId}
            isPending={conversationsQuery.isPending}
            isError={conversationsQuery.isError}
            onSelectConversation={(conversationId) =>
              router.push(`/chat/${conversationId}`)
            }
            className="hidden lg:block"
          />

          <div className="flex min-h-0 flex-col">
            {conversationQuery.isPending && activeConversationId ? (
              <div className="flex flex-1 items-center justify-center text-sm text-text-muted">
                Loading conversation...
              </div>
            ) : conversationQuery.isError ? (
              <div className="flex flex-1 items-center justify-center text-sm text-destructive">
                Could not load conversation.
              </div>
            ) : activeConversation ? (
              <>
                <header className="flex items-center gap-3 border-b border-border-default p-4">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="lg:hidden"
                    onClick={() => router.push("/chat")}
                    aria-label="Back to all chats"
                  >
                    <ChevronLeft />
                  </Button>
                  <Avatar>
                    <AvatarImage
                      src={getConversationAvatar(activeConversation) ?? undefined}
                      alt={getConversationName(activeConversation)}
                    />
                    <AvatarFallback>
                      {getConversationName(activeConversation).slice(0, 1)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h2 className="font-medium text-text-primary">
                      {getConversationName(activeConversation)}
                    </h2>
                    <p className="text-xs text-text-muted">Conversation</p>
                  </div>
                </header>

                <div
                  ref={messagesContainerRef}
                  className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-5 [scrollbar-color:var(--surface-active)_var(--surface-card)] [&::-webkit-scrollbar-track]:bg-surface-card [&::-webkit-scrollbar-thumb]:bg-surface-active"
                >
                  {conversationQuery.data?.messages.length === 0 && (
                    <p className="text-center text-sm text-text-muted">
                      No messages yet.
                    </p>
                  )}
                  {conversationQuery.data?.messages
                    .slice()
                    .reverse()
                    .map((message) => {
                      const isOutgoing = message.senderId === currentUserId;
                      const sender = activeConversation.participants.find(
                        (participant) => participant.id === message.senderId,
                      );

                      return (
                        <Message
                          key={message._id}
                          align={isOutgoing ? "end" : "start"}
                        >
                          <MessageAvatar>
                            <Avatar>
                              <AvatarImage
                                src={
                                  isOutgoing
                                    ? currentUserProfile?.profilePicture ??
                                      undefined
                                    : sender?.profile.profilePicture ??
                                      undefined
                                }
                                alt={isOutgoing ? "You" : sender?.profile.fullName ?? "Chat"}
                              />
                              <AvatarFallback>
                                {isOutgoing
                                  ? currentUserProfile?.fullName?.slice(0, 1) ??
                                    "Y"
                                  : sender?.profile.fullName?.slice(0, 1) ?? "C"}
                              </AvatarFallback>
                            </Avatar>
                          </MessageAvatar>
                          <MessageContent>
                            <Bubble
                              variant={isOutgoing ? "default" : "muted"}
                            >
                              <BubbleContent>{message.content}</BubbleContent>
                            </Bubble>
                            <MessageFooter>
                              {formatConversationTime(message.createdAt)}
                              {message.isEdited ? " · Edited" : ""}
                            </MessageFooter>
                          </MessageContent>
                        </Message>
                      );
                    })}
                  {pendingMessage && (
                    <Message align="end">
                      <MessageAvatar>
                        <Avatar>
                          <AvatarImage
                            src={
                              currentUserProfile?.profilePicture ?? undefined
                            }
                            alt="You"
                          />
                          <AvatarFallback>
                            {currentUserProfile?.fullName?.slice(0, 1) ?? "Y"}
                          </AvatarFallback>
                        </Avatar>
                      </MessageAvatar>
                      <MessageContent>
                        <Bubble variant="default">
                          <BubbleContent>{pendingMessage.content}</BubbleContent>
                        </Bubble>
                        <MessageFooter>
                          <span className="inline-flex items-center gap-1">
                            <Clock3
                              aria-label="Sending"
                              size={12}
                              className="shrink-0"
                            />
                            {formatConversationTime(pendingMessage.createdAt)}
                          </span>
                        </MessageFooter>
                      </MessageContent>
                    </Message>
                  )}
                </div>

                <form
                  onSubmit={handleSend}
                  className="flex items-center gap-2 border-t border-border-default p-4"
                >
                  <input
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    placeholder="Type a message..."
                    className="h-10 min-w-0 flex-1 rounded-lg border border-border-default bg-surface-muted px-3 text-sm text-text-primary outline-none focus:border-primary"
                  />
                  <Button
                    type="submit"
                    size="icon"
                    disabled={
                      sendMessage.isPending ||
                      !draft.trim() ||
                      !activeParticipant
                    }
                    aria-label="Send message"
                  >
                    {sendMessage.isPending ? (
                      <LoaderCircle className="animate-spin" />
                    ) : (
                      <Send />
                    )}
                  </Button>
                </form>
              </>
            ) : (
              <div className="flex flex-1 items-center justify-center text-sm text-text-muted">
                Select a conversation to start chatting.
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

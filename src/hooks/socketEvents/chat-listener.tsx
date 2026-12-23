"use client";

import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useSocket } from "@/hooks/socket/useSocket";
import { ChatMessage } from "@/types/chat.types";
import { addMessagetoCache } from "@/utils/chat/message-cache";

export default function ChatListener() {
  const { socket } = useSocket();
  const queryClient = useQueryClient();
  useEffect(() => {
    if (!socket) return;

    const handleNewMessage = (message: ChatMessage) => {
      console.log("New message received:", message);
      addMessagetoCache(queryClient, message);
    };

    socket.on("new:message", handleNewMessage);
    return () => {
      socket.off("new:message", handleNewMessage);
    };
  }, [socket, queryClient]);

  return null;
}

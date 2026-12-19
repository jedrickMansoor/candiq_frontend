"use client";

import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useSocket } from "@/hooks/socket/useSocket";
import { addNotificationToCache } from "@/utils/notification/notification-cache";
import type { Notification } from "@/types/notification.types";

export default function NotificationListener() {
  const { socket } = useSocket();
  const queryClient = useQueryClient();
  useEffect(() => {
    if (!socket) return;

    const handleNewNotification = (notification: Notification) => {
      addNotificationToCache(queryClient, notification);
    };

    socket.on("new:notification", handleNewNotification);
    return () => {
      socket.off("new:notification", handleNewNotification);
    };
  }, [socket, queryClient]);

  return null;
}

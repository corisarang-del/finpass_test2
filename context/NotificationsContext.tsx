"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  INITIAL_NOTIFICATIONS,
  NOTIF_STORAGE_KEY,
  parseNotifications,
  type NotificationItem,
} from "@/lib/notifications";

interface NotificationsContextValue {
  notifications: NotificationItem[];
  unreadCount: number;
  markRead: (id: number) => void;
  markAllRead: () => void;
  resetNotifications: () => void;
}

const NotificationsContext = createContext<NotificationsContextValue>({
  notifications: INITIAL_NOTIFICATIONS,
  unreadCount: INITIAL_NOTIFICATIONS.filter((n) => !n.read).length,
  markRead: () => {},
  markAllRead: () => {},
  resetNotifications: () => {},
});

export function NotificationsProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  useEffect(() => {
    const saved = parseNotifications(localStorage.getItem(NOTIF_STORAGE_KEY));
    if (saved) setNotifications(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem(NOTIF_STORAGE_KEY, JSON.stringify(notifications));
  }, [notifications]);

  const markRead = (id: number) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const resetNotifications = () => {
    setNotifications(INITIAL_NOTIFICATIONS);
  };

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  return (
    <NotificationsContext.Provider
      value={{ notifications, unreadCount, markRead, markAllRead, resetNotifications }}
    >
      {children}
    </NotificationsContext.Provider>
  );
}

export function useNotifications() {
  return useContext(NotificationsContext);
}

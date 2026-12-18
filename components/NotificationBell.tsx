"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Bell, X, Check, CheckCheck, MessageSquare, ArrowUp, Award, Info } from "lucide-react";
import { useNotifications, Notification } from "@/hooks/use-notifications";

export default function NotificationBell() {
  const { notifications, unreadCount, markAsRead, markAllAsRead, clearNotification } = useNotifications();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function getNotificationIcon(type: Notification["type"]) {
    switch (type) {
      case "reply": return <MessageSquare size={16} className="text-blue-600" />;
      case "upvote": return <ArrowUp size={16} className="text-emerald-600" />;
      case "achievement": return <Award size={16} className="text-violet-600" />;
      case "mention": return <Info size={16} className="text-amber-600" />;
      default: return <Info size={16} className="text-slate-600" />;
    }
  }

  function getNotificationColor(type: Notification["type"]) {
    switch (type) {
      case "reply": return "bg-blue-100";
      case "upvote": return "bg-emerald-100";
      case "achievement": return "bg-violet-100";
      case "mention": return "bg-amber-100";
      default: return "bg-slate-100";
    }
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative rounded-lg p-2 text-slate-600 hover:bg-slate-100 transition-colors"
      >
        <Bell size={20} />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-96 rounded-2xl border border-slate-200 bg-white shadow-xl z-50">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-200 p-4">
            <h3 className="font-bold text-slate-900">Notifications</h3>
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="flex items-center gap-1 text-xs font-semibold text-emerald-600 hover:text-emerald-700"
              >
                <CheckCheck size={14} />
                Mark all as read
              </button>
            )}
          </div>

          {/* Notifications List */}
          <div className="max-h-96 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-8 text-center">
                <Bell size={32} className="mx-auto text-slate-300 mb-2" />
                <p className="text-sm text-slate-500">No notifications yet</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {notifications.map(notification => (
                  <div
                    key={notification.id}
                    className={`flex items-start gap-3 p-4 hover:bg-slate-50 transition-colors ${
                      !notification.read ? "bg-emerald-50/30" : ""
                    }`}
                  >
                    <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${getNotificationColor(notification.type)}`}>
                      {getNotificationIcon(notification.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-slate-900">{notification.title}</p>
                          <p className="text-xs text-slate-600 mt-0.5">{notification.message}</p>
                          <p className="text-[10px] text-slate-400 mt-1">
                            {new Date(notification.createdAt).toLocaleString()}
                          </p>
                        </div>
                        <div className="flex items-center gap-1">
                          {!notification.read && (
                            <button
                              onClick={() => markAsRead(notification.id)}
                              className="rounded p-1 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50"
                              title="Mark as read"
                            >
                              <Check size={14} />
                            </button>
                          )}
                          <button
                            onClick={() => clearNotification(notification.id)}
                            className="rounded p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                            title="Dismiss"
                          >
                            <X size={14} />
                          </button>
                        </div>
                      </div>
                      {notification.link && (
                        <Link
                          href={notification.link}
                          className="mt-2 inline-block text-xs font-semibold text-emerald-600 hover:underline"
                          onClick={() => setIsOpen(false)}
                        >
                          View →
                        </Link>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {notifications.length > 0 && (
            <div className="border-t border-slate-200 p-3">
              <Link
                href="/notifications"
                className="block text-center text-sm font-semibold text-emerald-600 hover:text-emerald-700"
                onClick={() => setIsOpen(false)}
              >
                View all notifications
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
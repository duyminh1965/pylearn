"use client";

import { useEffect, useState } from "react";
import { useSocket } from "@/hooks/use-socket";
import { Users, Circle } from "lucide-react";

interface ActiveUser {
  userId: string;
  name: string;
  avatar: string;
  level: number;
}

export default function ActiveUsers() {
  const { on, isConnected } = useSocket();
  const [activeUsers, setActiveUsers] = useState<ActiveUser[]>([]);

  useEffect(() => {
    if (!isConnected) return;

    // Fetch initial active users
    fetch("/api/users/active")
      .then(res => res.json())
      .then(data => setActiveUsers(data.users || []))
      .catch(err => console.error("Failed to fetch active users:", err));

    // Listen for users coming online
    const unsubOnline = on("user:online", ({ userId }) => {
      // Fetch user details and add to list
      fetch(`/api/users/${userId}`)
        .then(res => res.json())
        .then(user => {
          setActiveUsers(prev => {
            if (prev.find(u => u.userId === userId)) return prev;
            return [...prev, user];
          });
        })
        .catch(err => console.error("Failed to fetch user:", err));
    });

    // Listen for users going offline
    const unsubOffline = on("user:offline", ({ userId }) => {
      setActiveUsers(prev => prev.filter(u => u.userId !== userId));
    });

    return () => {
      unsubOnline();
      unsubOffline();
    };
  }, [isConnected, on]);

  if (activeUsers.length === 0) return null;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900">
          <Users size={16} className="text-emerald-600" />
          Active Now
        </h3>
        <span className="flex items-center gap-1 text-xs text-slate-500">
          <Circle size={8} className="text-emerald-500 fill-emerald-500 animate-pulse" />
          {activeUsers.length} online
        </span>
      </div>

      <div className="space-y-2">
        {activeUsers.slice(0, 5).map(user => (
          <div key={user.userId} className="flex items-center gap-2">
            <div className="relative">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 text-xs font-bold text-white">
                {user.avatar}
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-slate-900 truncate">{user.name}</div>
              <div className="text-[10px] text-slate-500">Lvl {user.level}</div>
            </div>
          </div>
        ))}
        {activeUsers.length > 5 && (
          <p className="text-xs text-slate-500 text-center pt-2">
            +{activeUsers.length - 5} more online
          </p>
        )}
      </div>
    </div>
  );
}
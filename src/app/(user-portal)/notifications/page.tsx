"use client";

import { useEffect, useState } from "react";
import { getUserNotifications, markNotificationAsRead } from "@/actions/notification";
import { useSession } from "@/lib/auth-client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Bell, BellOff, Check, Loader2 } from "lucide-react";

export default function NotificationsPage() {
  const { data: session } = useSession();
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!session?.user?.id) return;
    getUserNotifications(session.user.id)
      .then(setNotifications)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [session]);

  const handleMarkRead = async (id: string) => {
    try {
      await markNotificationAsRead(id);
      setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)));
    } catch {
      toast.error("Failed to mark as read.");
    }
  };

  const handleMarkAllRead = async () => {
    const unread = notifications.filter((n) => !n.isRead);
    try {
      await Promise.all(unread.map((n) => markNotificationAsRead(n.id)));
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
      toast.success("All notifications marked as read.");
    } catch {
      toast.error("Failed to mark all as read.");
    }
  };

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  if (loading) return <div className="min-h-[60vh] flex items-center justify-center"><Loader2 className="size-10 text-blue-500 animate-spin" /></div>;

  return (
    <div className="container mx-auto max-w-2xl px-4 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Notifications</h1>
          <p className="text-neutral-400 mt-1">
            {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount > 1 ? "s" : ""}` : "All caught up!"}
          </p>
        </div>
        {unreadCount > 0 && (
          <Button variant="outline" className="border-neutral-700 gap-2 text-xs" onClick={handleMarkAllRead}>
            <Check className="size-3" /> Mark all read
          </Button>
        )}
      </div>

      {notifications.length === 0 ? (
        <Card className="bg-neutral-900/50 border-neutral-800">
          <CardContent className="py-16 text-center">
            <BellOff className="size-16 text-neutral-600 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-white mb-2">No notifications yet</h2>
            <p className="text-neutral-400">You&apos;ll receive updates about your orders and promotions here.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-2">
          {notifications.map((notif) => (
            <Card
              key={notif.id}
              className={`transition-all ${notif.isRead ? "bg-neutral-900/30 border-neutral-800" : "bg-blue-950/10 border-blue-900/30 hover:border-blue-800/40"}`}
            >
              <CardContent className="py-4 px-5">
                <div className="flex items-start gap-3">
                  <div className={`size-9 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${notif.isRead ? "bg-neutral-800 text-neutral-500" : "bg-blue-600/20 text-blue-400"}`}>
                    <Bell className="size-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className={`text-sm font-medium ${notif.isRead ? "text-neutral-400" : "text-white"}`}>{notif.title}</p>
                        <p className={`text-sm mt-0.5 ${notif.isRead ? "text-neutral-500" : "text-neutral-300"}`}>{notif.message}</p>
                      </div>
                      {!notif.isRead && (
                        <Button variant="ghost" size="sm" className="text-blue-400 hover:text-blue-300 text-xs shrink-0 h-7" onClick={() => handleMarkRead(notif.id)}>
                          Mark read
                        </Button>
                      )}
                    </div>
                    <p className="text-[10px] text-neutral-600 mt-2">{new Date(notif.createdAt).toLocaleString()}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

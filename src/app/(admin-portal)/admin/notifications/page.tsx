"use client";

import { useEffect, useState } from "react";
import { sendBroadcastNotification, sendUserNotification } from "@/actions/notification";
import { getAllUsers } from "@/actions/admin";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useSession } from "@/lib/auth-client";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Bell, Send, Loader2, Megaphone, UserCheck } from "lucide-react";

export default function AdminNotificationsPage() {
  const { data: session } = useSession();
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Form state
  const [mode, setMode] = useState<"broadcast" | "targeted">("broadcast");
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [targetUserId, setTargetUserId] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    getAllUsers().then(setUsers).catch(console.error).finally(() => setLoading(false));
  }, []);

  const handleSend = async () => {
    if (!title.trim() || !message.trim()) { toast.error("Title and message are required."); return; }
    if (mode === "targeted" && !targetUserId) { toast.error("Please select a target user."); return; }
    if (!session?.user?.id) { toast.error("Session not available."); return; }

    setSending(true);
    try {
      if (mode === "broadcast") {
        await sendBroadcastNotification(session.user.id, title, message);
        toast.success("Broadcast notification sent to all users!");
      } else {
        await sendUserNotification(session.user.id, targetUserId, title, message);
        const u = users.find((u) => u.id === targetUserId);
        toast.success(`Notification sent to ${u?.name || "user"}.`);
      }
      setTitle(""); setMessage(""); setTargetUserId("");
    } catch (err: any) {
      toast.error(err?.message || "Failed to send notification.");
    } finally { setSending(false); }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Notifications</h1>
        <p className="text-neutral-400 mt-1">Send broadcast or targeted notifications to users.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Mode selector */}
        <Card
          className={`cursor-pointer transition-all border-2 ${mode === "broadcast" ? "border-emerald-500 bg-emerald-500/5" : "border-neutral-800 bg-neutral-900/50 hover:border-neutral-700"}`}
          onClick={() => setMode("broadcast")}
        >
          <CardContent className="flex items-center gap-4 py-6">
            <div className={`size-12 rounded-xl flex items-center justify-center ${mode === "broadcast" ? "bg-emerald-500/20 text-emerald-400" : "bg-neutral-800 text-neutral-500"}`}>
              <Megaphone className="size-6" />
            </div>
            <div>
              <CardTitle className="text-lg text-white">Broadcast</CardTitle>
              <CardDescription className="text-neutral-400">Send to all registered users</CardDescription>
            </div>
          </CardContent>
        </Card>

        <Card
          className={`cursor-pointer transition-all border-2 ${mode === "targeted" ? "border-blue-500 bg-blue-500/5" : "border-neutral-800 bg-neutral-900/50 hover:border-neutral-700"}`}
          onClick={() => setMode("targeted")}
        >
          <CardContent className="flex items-center gap-4 py-6">
            <div className={`size-12 rounded-xl flex items-center justify-center ${mode === "targeted" ? "bg-blue-500/20 text-blue-400" : "bg-neutral-800 text-neutral-500"}`}>
              <UserCheck className="size-6" />
            </div>
            <div>
              <CardTitle className="text-lg text-white">Targeted</CardTitle>
              <CardDescription className="text-neutral-400">Send to a specific user</CardDescription>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Notification form */}
      <Card className="bg-neutral-900/50 border-neutral-800">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Bell className="size-5" /> Compose Notification
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {mode === "targeted" && (
            <div className="space-y-2">
              <Label className="text-neutral-300">Target User *</Label>
              <Select value={targetUserId} onValueChange={(v: string | null) => setTargetUserId(v || "")}>
                <SelectTrigger className="bg-neutral-900 border-neutral-800 text-white">
                  <SelectValue placeholder={loading ? "Loading users..." : "Select a user"} />
                </SelectTrigger>
                <SelectContent className="bg-neutral-900 border-neutral-800 max-h-60">
                  {users.map((u) => (
                    <SelectItem key={u.id} value={u.id} className="text-white focus:bg-neutral-800 focus:text-white">
                      {u.name} — {u.email}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          <div className="space-y-2">
            <Label className="text-neutral-300">Title *</Label>
            <Input placeholder="Notification title" value={title} onChange={(e) => setTitle(e.target.value)} className="bg-neutral-900 border-neutral-800 focus-visible:ring-emerald-500" />
          </div>

          <div className="space-y-2">
            <Label className="text-neutral-300">Message *</Label>
            <textarea rows={3} placeholder="Write your notification message..." value={message} onChange={(e) => setMessage(e.target.value)} className="flex w-full rounded-md border border-neutral-800 bg-neutral-900 px-3 py-2 text-sm text-white placeholder:text-neutral-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-emerald-500 resize-none" />
          </div>

          <Button className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2" onClick={handleSend} disabled={sending}>
            {sending ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
            {sending ? "Sending..." : "Send Notification"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { getFeedbacks } from "@/actions/feedback";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Star, Search, Loader2, MessageCircle } from "lucide-react";

export default function AdminFeedbackPage() {
  const [feedbacks, setFeedbacks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getFeedbacks().then(setFeedbacks).catch(console.error).finally(() => setLoading(false));
  }, []);

  const filtered = feedbacks.filter(
    (f) =>
      f.user?.name?.toLowerCase().includes(search.toLowerCase()) ||
      f.message?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div className="h-[60vh] flex items-center justify-center"><Loader2 className="size-10 text-emerald-500 animate-spin" /></div>;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">User Feedback</h1>
        <p className="text-neutral-400 mt-1">{feedbacks.length} feedback submissions.</p>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-2.5 size-4 text-neutral-500" />
        <Input placeholder="Search feedback by user or message..." className="pl-9 bg-neutral-900 border-neutral-800 focus-visible:ring-emerald-500" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      {filtered.length === 0 ? (
        <Card className="bg-neutral-900/50 border-neutral-800">
          <CardContent className="py-12 text-center">
            <MessageCircle className="size-12 text-neutral-600 mx-auto mb-4" />
            <p className="text-neutral-400">No feedback submissions yet.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {filtered.map((fb) => (
            <Card key={fb.id} className="bg-neutral-900/50 border-neutral-800 hover:border-neutral-700 transition-colors">
              <CardContent className="py-4 px-5">
                <div className="flex items-start gap-4">
                  <div className="size-10 rounded-full bg-neutral-800 flex items-center justify-center text-sm font-medium text-white shrink-0">
                    {fb.user?.name?.charAt(0) || "?"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-medium text-white">{fb.user?.name || "Anonymous"}</p>
                      <p className="text-[10px] text-neutral-600">{new Date(fb.createdAt).toLocaleDateString()}</p>
                    </div>
                    <p className="text-xs text-neutral-500 mb-2">{fb.user?.email}</p>
                    {fb.rating && (
                      <div className="flex items-center gap-0.5 mb-2">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star key={s} className={`size-3.5 ${s <= fb.rating ? "text-amber-400 fill-amber-400" : "text-neutral-700"}`} />
                        ))}
                        <span className="text-xs text-neutral-500 ml-1">Platform rating</span>
                      </div>
                    )}
                    <p className="text-sm text-neutral-300 leading-relaxed">{fb.message}</p>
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

"use client";

import { useEffect, useState } from "react";
import { getProducts } from "@/actions/product";
import { getProductReviews, deleteReview } from "@/actions/review";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Star, Search, Trash2, Loader2, MessageSquare } from "lucide-react";

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const loadAllReviews = async () => {
    try {
      const products = await getProducts();
      const allReviews: any[] = [];
      for (const product of products) {
        const productReviews = await getProductReviews(product.id);
        allReviews.push(...productReviews.map((r: any) => ({ ...r, productName: product.name, productId: product.id })));
      }
      setReviews(allReviews);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadAllReviews(); }, []);

  const handleDelete = async (reviewId: string, productId: string) => {
    if (!confirm("Delete this review? This action cannot be undone.")) return;
    try {
      await deleteReview(reviewId, productId);
      toast.success("Review removed.");
      setReviews((prev) => prev.filter((r) => r.id !== reviewId));
    } catch {
      toast.error("Failed to delete review.");
    }
  };

  const filtered = reviews.filter(
    (r) =>
      r.productName?.toLowerCase().includes(search.toLowerCase()) ||
      r.user?.name?.toLowerCase().includes(search.toLowerCase()) ||
      r.comment?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div className="h-[60vh] flex items-center justify-center"><Loader2 className="size-10 text-emerald-500 animate-spin" /></div>;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Review Moderation</h1>
        <p className="text-neutral-400 mt-1">{reviews.length} reviews across all products.</p>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-2.5 size-4 text-neutral-500" />
        <Input placeholder="Search by product, user, or comment..." className="pl-9 bg-neutral-900 border-neutral-800 focus-visible:ring-emerald-500" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      {filtered.length === 0 ? (
        <Card className="bg-neutral-900/50 border-neutral-800">
          <CardContent className="py-12 text-center">
            <MessageSquare className="size-12 text-neutral-600 mx-auto mb-4" />
            <p className="text-neutral-400">No reviews found.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {filtered.map((review) => (
            <Card key={review.id} className="bg-neutral-900/50 border-neutral-800 hover:border-neutral-700 transition-colors">
              <CardContent className="py-4 px-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="size-8 rounded-full bg-neutral-800 flex items-center justify-center text-xs font-medium text-white shrink-0">
                        {review.user?.name?.charAt(0) || "?"}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">{review.user?.name || "Unknown"}</p>
                        <p className="text-xs text-neutral-500">{review.user?.email}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star key={s} className={`size-3.5 ${s <= review.rating ? "text-amber-400 fill-amber-400" : "text-neutral-700"}`} />
                        ))}
                      </div>
                      <span className="text-xs text-neutral-500">on</span>
                      <span className="text-xs font-medium text-blue-400">{review.productName}</span>
                    </div>

                    {review.comment && (
                      <p className="text-sm text-neutral-300 leading-relaxed">{review.comment}</p>
                    )}

                    <p className="text-[10px] text-neutral-600 mt-2">{new Date(review.createdAt).toLocaleDateString()}</p>
                  </div>

                  <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-400 hover:bg-red-950/30 shrink-0" onClick={() => handleDelete(review.id, review.productId)}>
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

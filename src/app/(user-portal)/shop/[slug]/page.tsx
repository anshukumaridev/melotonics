"use client";

import { useEffect, useState } from "react";
import { getProductBySlug } from "@/actions/product";
import { getProductReviews, addReview } from "@/actions/review";
import { addToCart } from "@/actions/cart";
import { useSession } from "@/lib/auth-client";
import { useCart } from "@/store/use-cart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  Star, ShoppingCart, Loader2, Package, ChevronRight,
  ShieldCheck, Truck, RotateCcw, Send,
} from "lucide-react";

export default function UserProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { data: session } = useSession();
  const addItem = useCart((s) => s.addItem);
  const slug = params.slug as string;

  const [product, setProduct] = useState<any>(null);
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [addingToCart, setAddingToCart] = useState(false);

  // Review form
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [hoverRating, setHoverRating] = useState(0);

  useEffect(() => {
    if (!slug) return;
    getProductBySlug(slug)
      .then(async (prod) => {
        if (!prod) { router.push("/shop"); return; }
        setProduct(prod);
        const revs = await getProductReviews(prod.id);
        setReviews(revs);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [slug]);

  const handleAddToCart = async () => {
    if (!session?.user?.id || !product) return;
    setAddingToCart(true);
    try {
      await addToCart(session.user.id, product.id, 1);
      addItem({ productId: product.id, name: product.name, price: product.price, quantity: 1, image: product.images?.[0] });
      toast.success(`${product.name} added to cart!`);
    } catch { toast.error("Failed to add to cart."); }
    finally { setAddingToCart(false); }
  };

  const handleSubmitReview = async () => {
    if (!session?.user?.id || !product) return;
    if (!comment.trim()) { toast.error("Please write a review comment."); return; }
    setSubmitting(true);
    try {
      await addReview(session.user.id, product.id, rating, comment);
      const revs = await getProductReviews(product.id);
      setReviews(revs);
      setComment("");
      setRating(5);
      toast.success("Review submitted!");
    } catch { toast.error("Failed to submit review."); }
    finally { setSubmitting(false); }
  };

  const avgRating = reviews.length
    ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    : null;

  if (loading) return <div className="min-h-[60vh] flex items-center justify-center"><Loader2 className="size-10 text-blue-500 animate-spin" /></div>;
  if (!product) return null;

  return (
    <div className="container mx-auto max-w-6xl px-4 py-8 space-y-8">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm text-neutral-500">
        <Link href="/shop" className="hover:text-neutral-300 transition-colors">Products</Link>
        <ChevronRight className="size-4" />
        {product.category && (
          <>
            <span className="text-neutral-400">{product.category.name}</span>
            <ChevronRight className="size-4" />
          </>
        )}
        <span className="text-neutral-300 truncate">{product.name}</span>
      </nav>

      {/* Product Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Image */}
        <div className="aspect-square rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800 flex items-center justify-center">
          {product.images?.[0] ? (
            <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <Package className="size-16 text-neutral-600" />
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <h1 className="text-3xl font-bold tracking-tight text-white mb-3">{product.name}</h1>

          <div className="flex items-center gap-3 text-sm mb-4">
            {avgRating && (
              <div className="flex items-center gap-1">
                <Star className="size-4 text-amber-400 fill-amber-400" />
                <span className="text-white font-medium">{avgRating}</span>
                <span className="text-neutral-500">({reviews.length} reviews)</span>
              </div>
            )}
            <span className="text-neutral-700">|</span>
            <span className={product.stock > 0 ? "text-emerald-400" : "text-red-400"}>
              {product.stock > 0 ? `In Stock (${product.stock})` : "Out of Stock"}
            </span>
          </div>

          <p className="text-3xl font-bold text-white mb-6">${product.price.toFixed(2)}</p>

          <p className="text-neutral-400 leading-relaxed mb-8">{product.description}</p>

          {product.category && (
            <Badge variant="outline" className="w-fit border-neutral-700 text-neutral-400 mb-6">
              {product.category.name}
            </Badge>
          )}

          <div className="mt-auto space-y-4">
            <Button
              size="lg"
              className="w-full h-14 text-lg bg-blue-600 hover:bg-blue-700 text-white"
              disabled={product.stock <= 0 || addingToCart}
              onClick={handleAddToCart}
            >
              {addingToCart ? <Loader2 className="mr-2 size-5 animate-spin" /> : <ShoppingCart className="mr-2 size-5" />}
              {addingToCart ? "Adding..." : `Add to Cart — $${product.price.toFixed(2)}`}
            </Button>

            <div className="grid grid-cols-3 gap-3 pt-4">
              <div className="flex items-center gap-2 text-xs text-neutral-400">
                <ShieldCheck className="size-4 text-blue-400 shrink-0" /> Verified Quality
              </div>
              <div className="flex items-center gap-2 text-xs text-neutral-400">
                <Truck className="size-4 text-indigo-400 shrink-0" /> Fast Shipping
              </div>
              <div className="flex items-center gap-2 text-xs text-neutral-400">
                <RotateCcw className="size-4 text-purple-400 shrink-0" /> 30-Day Returns
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="space-y-6 pt-8 border-t border-neutral-800">
        <h2 className="text-2xl font-bold text-white">Customer Reviews</h2>

        {/* Write Review */}
        <Card className="bg-neutral-900/50 border-neutral-800">
          <CardHeader>
            <CardTitle className="text-lg text-white">Write a Review</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Star Rating Picker */}
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <button
                  key={s}
                  type="button"
                  className="p-0.5 transition-transform hover:scale-110"
                  onMouseEnter={() => setHoverRating(s)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => setRating(s)}
                >
                  <Star
                    className={`size-6 transition-colors ${
                      s <= (hoverRating || rating)
                        ? "text-amber-400 fill-amber-400"
                        : "text-neutral-700"
                    }`}
                  />
                </button>
              ))}
              <span className="text-sm text-neutral-400 ml-2">{rating}/5</span>
            </div>

            <textarea
              rows={3}
              placeholder="Share your experience with this product..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="flex w-full rounded-md border border-neutral-800 bg-neutral-900 px-3 py-2 text-sm text-white placeholder:text-neutral-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-500 resize-none"
            />

            <Button
              className="bg-blue-600 hover:bg-blue-700 text-white gap-2"
              onClick={handleSubmitReview}
              disabled={submitting}
            >
              {submitting ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
              Submit Review
            </Button>
          </CardContent>
        </Card>

        {/* Reviews List */}
        {reviews.length === 0 ? (
          <p className="text-neutral-500 text-center py-8">No reviews yet. Be the first to review this product!</p>
        ) : (
          <div className="space-y-3">
            {reviews.map((review) => (
              <Card key={review.id} className="bg-neutral-900/30 border-neutral-800">
                <CardContent className="py-4 px-5">
                  <div className="flex items-start gap-3">
                    <div className="size-9 rounded-full bg-neutral-800 flex items-center justify-center text-sm font-medium text-white shrink-0">
                      {review.user?.name?.charAt(0) || "?"}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-white">{review.user?.name || "Anonymous"}</p>
                        <p className="text-[10px] text-neutral-600">{new Date(review.createdAt).toLocaleDateString()}</p>
                      </div>
                      <div className="flex items-center gap-0.5 my-1">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star key={s} className={`size-3.5 ${s <= review.rating ? "text-amber-400 fill-amber-400" : "text-neutral-700"}`} />
                        ))}
                      </div>
                      {review.comment && <p className="text-sm text-neutral-300 mt-1">{review.comment}</p>}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

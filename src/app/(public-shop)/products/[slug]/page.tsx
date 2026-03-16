import { getProductBySlug } from "@/actions/product";
import { AddToCartButton } from "@/components/shop/add-to-cart-button";
import { Badge } from "@/components/ui/badge";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight, Star, ShieldCheck, Truck, RotateCcw } from "lucide-react";

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const inStock = product.stock > 0;
  
  // Calculate average rating if reviews exist
  const averageRating = product.reviews?.length 
    ? (product.reviews.reduce((acc, rev) => acc + (rev.rating || 0), 0) / product.reviews.length).toFixed(1)
    : "No ratings yet";

  return (
    <div className="min-h-screen bg-neutral-950 px-4 py-8 md:py-16 text-neutral-50 selection:bg-blue-500/30">
      <div className="container mx-auto max-w-6xl">
        
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-sm text-neutral-500 mb-8">
          <Link href="/products" className="hover:text-neutral-300 transition-colors">Products</Link>
          <ChevronRight className="size-4" />
          {product.category && (
            <>
              <Link href={`/category/${product.category.slug}`} className="hover:text-neutral-300 transition-colors">
                {product.category.name}
              </Link>
              <ChevronRight className="size-4" />
            </>
          )}
          <span className="text-neutral-300 truncate max-w-[200px] sm:max-w-none">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800 flex items-center justify-center">
              {product.images[0] ? (
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-neutral-600">No Image Available</span>
              )}
              {/* Optional: Add a subtle inner shadow/glow for depth */}
              <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl pointer-events-none"></div>
            </div>
            {/* Thumbnails if multiple images exist */}
            {product.images.length > 1 && (
              <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                {product.images.map((img, i) => (
                  <button key={i} className="relative size-20 sm:size-24 rounded-xl overflow-hidden bg-neutral-900 border border-neutral-800 shrink-0 hover:border-blue-500 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <img src={img} alt={`${product.name} view ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="mb-6">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4 text-white">
                {product.name}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <div className="flex items-center gap-1 text-yellow-500">
                  <Star className="size-5 fill-current" />
                  <span className="font-medium text-neutral-300 ml-1">{averageRating}</span>
                  <span className="text-neutral-500 ml-1">({product.reviews?.length || 0} reviews)</span>
                </div>
                <span className="text-neutral-700">|</span>
                <span className="text-neutral-400">SKU: {product.id.split('-')[0].toUpperCase()}</span>
                <span className="text-neutral-700">|</span>
                {inStock ? (
                  <span className="text-emerald-400 flex items-center gap-1">
                    <span className="relative flex size-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full size-2 bg-emerald-500"></span>
                    </span>
                    In Stock ({product.stock} units)
                  </span>
                ) : (
                  <span className="text-red-400">Out of Stock</span>
                )}
              </div>
            </div>

            <div className="mb-8">
              <span className="text-4xl font-bold text-white">${product.price.toFixed(2)}</span>
            </div>

            <div className="prose prose-invert prose-neutral max-w-none mb-10 text-neutral-400 leading-relaxed">
              {product.description}
            </div>

            {/* Action Area */}
            <div className="mt-auto">
              {product.category && (
                <div className="mb-6">
                  <Link href={`/category/${product.category.slug}`}>
                    <Badge variant="outline" className="border-neutral-800 text-neutral-400 bg-neutral-900 hover:text-white transition-colors">
                      Category: {product.category.name}
                    </Badge>
                  </Link>
                </div>
              )}

              <div className="pt-6 border-t border-neutral-800 space-y-6">
                <AddToCartButton product={product} />

                {/* Trust Badges */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                  <div className="flex items-center gap-3 text-sm text-neutral-400">
                    <ShieldCheck className="size-5 text-blue-400 shrink-0" />
                    <span>Tested & Verified Quality</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-neutral-400">
                    <Truck className="size-5 text-indigo-400 shrink-0" />
                    <span>Same-day Dispatch</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-neutral-400">
                    <RotateCcw className="size-5 text-purple-400 shrink-0" />
                    <span>30-Day Returns</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

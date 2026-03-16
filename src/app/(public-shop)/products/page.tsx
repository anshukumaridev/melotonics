import { getProducts } from "@/actions/product";
import { getCategories } from "@/actions/category";
import { ProductCard } from "@/components/shop/product-card";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export default async function ProductsPage() {
  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);

  return (
    <div className="min-h-screen bg-neutral-950 px-4 py-8 md:py-16 text-neutral-50 selection:bg-blue-500/30">
      <div className="container mx-auto max-w-7xl">
        
        {/* Header & Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-neutral-800 pb-8">
          <div>
            <h1 className="text-4xl font-bold tracking-tight mb-4">All Components</h1>
            <p className="text-neutral-400 max-w-2xl">
              Browse our complete catalog of precision electronic parts, microcontrollers, and sensory equipment.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary" className="bg-blue-600/20 text-blue-400 hover:bg-blue-600/30 px-3 py-1">
              All Products
            </Badge>
            {categories.map((cat) => (
              <Link key={cat.id} href={`/category/${cat.slug}`}>
                <Badge variant="outline" className="border-neutral-800 text-neutral-400 hover:text-neutral-200 hover:border-neutral-600 px-3 py-1 transition-colors">
                  {cat.name}
                </Badge>
              </Link>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        {products.length === 0 ? (
          <div className="text-center py-24 bg-neutral-900/30 rounded-2xl border border-neutral-800">
            <h3 className="text-xl font-medium text-neutral-300">No products found</h3>
            <p className="text-neutral-500 mt-2">We are currently restocking our inventory.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
        
      </div>
    </div>
  );
}

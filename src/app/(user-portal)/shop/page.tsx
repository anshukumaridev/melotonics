"use client";

import { useEffect, useState } from "react";
import { getProducts } from "@/actions/product";
import { getCategories } from "@/actions/category";
import { addToCart } from "@/actions/cart";
import { useSession } from "@/lib/auth-client";
import { useCart } from "@/store/use-cart";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import Link from "next/link";
import { Search, ShoppingCart, Loader2, Package, Star, Filter } from "lucide-react";

export default function UserProductsPage() {
  const { data: session } = useSession();
  const addItem = useCart((s) => s.addItem);
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [addingId, setAddingId] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([getProducts(), getCategories()])
      .then(([prods, cats]) => { setProducts(prods); setCategories(cats); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleAddToCart = async (product: any) => {
    if (!session?.user?.id) return;
    setAddingId(product.id);
    try {
      await addToCart(session.user.id, product.id, 1);
      addItem({ productId: product.id, name: product.name, price: product.price, quantity: 1, image: product.images?.[0] });
      toast.success(`${product.name} added to cart!`);
    } catch {
      toast.error("Failed to add to cart.");
    } finally {
      setAddingId(null);
    }
  };

  const filtered = products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.description?.toLowerCase().includes(search.toLowerCase());
    const matchCategory = !selectedCategory || p.categoryId === selectedCategory;
    return matchSearch && matchCategory;
  });

  if (loading) return <div className="min-h-[60vh] flex items-center justify-center"><Loader2 className="size-10 text-blue-500 animate-spin" /></div>;

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Browse Products</h1>
        <p className="text-neutral-400 mt-1">{products.length} components available</p>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-2.5 size-4 text-neutral-500" />
          <Input placeholder="Search components..." className="pl-9 bg-neutral-900 border-neutral-800" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button
            variant={selectedCategory === "" ? "default" : "outline"}
            size="sm"
            className={selectedCategory === "" ? "bg-blue-600 text-white" : "border-neutral-700"}
            onClick={() => setSelectedCategory("")}
          >
            All
          </Button>
          {categories.map((cat) => (
            <Button
              key={cat.id}
              variant={selectedCategory === cat.id ? "default" : "outline"}
              size="sm"
              className={selectedCategory === cat.id ? "bg-blue-600 text-white" : "border-neutral-700"}
              onClick={() => setSelectedCategory(cat.id)}
            >
              {cat.name}
            </Button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <Card className="bg-neutral-900/50 border-neutral-800">
          <CardContent className="py-16 text-center">
            <Package className="size-16 text-neutral-600 mx-auto mb-4" />
            <p className="text-neutral-400">No products found matching your search.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((product) => (
            <Card key={product.id} className="bg-neutral-900/50 border-neutral-800 hover:border-neutral-700 transition-all group overflow-hidden">
              <div className="aspect-square bg-neutral-800 overflow-hidden relative">
                {product.images?.[0] ? (
                  <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Package className="size-12 text-neutral-600" />
                  </div>
                )}
                {product.stock <= 0 && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                    <Badge variant="destructive">Out of Stock</Badge>
                  </div>
                )}
              </div>
              <CardContent className="p-4 space-y-3">
                <div>
                  <Link href={`/shop/${product.slug}`} className="text-sm font-medium text-white hover:text-blue-400 transition-colors line-clamp-1">
                    {product.name}
                  </Link>
                  <p className="text-xs text-neutral-500 mt-0.5 line-clamp-2">{product.description}</p>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-blue-400">${product.price.toFixed(2)}</span>
                  <Badge variant="outline" className="border-neutral-700 text-neutral-400 text-[10px]">
                    {product.category?.name}
                  </Badge>
                </div>
                {product.reviews?.length > 0 && (
                  <div className="flex items-center gap-1">
                    <Star className="size-3.5 text-amber-400 fill-amber-400" />
                    <span className="text-xs text-neutral-400">
                      {(product.reviews.reduce((a: number, r: any) => a + r.rating, 0) / product.reviews.length).toFixed(1)}
                    </span>
                    <span className="text-xs text-neutral-600">({product.reviews.length})</span>
                  </div>
                )}
                <Button
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs h-9"
                  disabled={product.stock <= 0 || addingId === product.id}
                  onClick={() => handleAddToCart(product)}
                >
                  {addingId === product.id ? (
                    <Loader2 className="size-3.5 animate-spin mr-1" />
                  ) : (
                    <ShoppingCart className="size-3.5 mr-1" />
                  )}
                  Add to Cart
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

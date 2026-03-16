import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    slug: string;
    price: number;
    images: string[];
    category?: { name: string; slug: string } | null;
    stock: number;
  };
}

export function ProductCard({ product }: ProductCardProps) {
  const isOutOfStock = product.stock <= 0;

  return (
    <Link href={`/products/${product.slug}`} className="group block h-full">
      <Card className="h-full overflow-hidden border-neutral-800 bg-neutral-900/40 hover:bg-neutral-800/60 transition-colors">
        <div className="relative aspect-square overflow-hidden bg-neutral-950">
          {product.images[0] ? (
            <img
              src={product.images[0]}
              alt={product.name}
              className="object-cover h-full w-full transition-transform duration-500 group-hover:scale-110"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-neutral-900 text-neutral-600">
              No Image
            </div>
          )}
          
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {isOutOfStock && (
              <Badge variant="destructive" className="bg-red-500/20 text-red-500 border-red-500/30">
                Out of Stock
              </Badge>
            )}
            {product.category && (
              <Badge variant="outline" className="bg-neutral-950/80 backdrop-blur-sm border-neutral-700 text-neutral-300">
                {product.category.name}
              </Badge>
            )}
          </div>
        </div>

        <CardContent className="p-5">
          <h3 className="line-clamp-2 text-lg font-medium text-neutral-100 group-hover:text-blue-400 transition-colors">
            {product.name}
          </h3>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-xl font-bold text-white">
              ${product.price.toFixed(2)}
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

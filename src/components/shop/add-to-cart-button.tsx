"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import { useCart } from "@/store/use-cart";
import { addToCart as addToCartAction } from "@/actions/cart";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Check, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface AddToCartButtonProps {
  product: {
    id: string;
    name: string;
    price: number;
    stock: number;
    images: string[];
  };
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const addItem = useCart((state) => state.addItem);
  const cartItems = useCart((state) => state.items);
  
  const [isAdding, setIsAdding] = useState(false);
  
  const isOutOfStock = product.stock <= 0;
  const itemInCart = cartItems.find((i) => i.productId === product.id);
  const currentQtyInCart = itemInCart?.quantity || 0;
  const isMaxStockReached = currentQtyInCart >= product.stock;

  const handleAddToCart = async () => {
    if (!session?.user) {
      toast.error("Please login to add items to your cart.");
      router.push("/login");
      return;
    }

    if (isMaxStockReached) {
      toast.error(`You have already added the maximum available stock (${product.stock}) to your cart.`);
      return;
    }

    setIsAdding(true);
    
    try {
      // Save to database
      await addToCartAction(session.user.id, product.id, 1);
      
      // Also update local Zustand store for instant badge update
      addItem({
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        image: product.images[0],
      });
      
      toast.success(`${product.name} added to cart!`);
    } catch (error) {
      toast.error("Failed to add to cart. Please try again.");
    } finally {
      setIsAdding(false);
    }
  };

  if (isPending) {
    return (
      <Button disabled size="lg" className="w-full h-14 text-lg bg-neutral-800">
        <Loader2 className="mr-2 size-5 animate-spin" /> Loading
      </Button>
    );
  }

  if (isOutOfStock) {
    return (
      <Button disabled size="lg" variant="destructive" className="w-full h-14 text-lg bg-red-500/20 text-red-500 border border-red-500/30">
        Out of Stock
      </Button>
    );
  }

  return (
    <Button 
      size="lg" 
      onClick={handleAddToCart}
      disabled={isAdding || isMaxStockReached}
      className="w-full h-14 text-lg bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-900/20 transition-all active:scale-95"
    >
      {isAdding ? (
        <><Loader2 className="mr-2 size-5 animate-spin" /> Adding...</>
      ) : isMaxStockReached ? (
        <><Check className="mr-2 size-5" /> Max Stock in Cart</>
      ) : (
        <><ShoppingCart className="mr-2 size-5" /> Add to Cart — ${(product.price).toFixed(2)}</>
      )}
    </Button>
  );
}

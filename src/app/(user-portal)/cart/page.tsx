"use client";

import { useEffect, useState } from "react";
import { getUserCart, updateCartItemQuantity, removeFromCart } from "@/actions/cart";
import { useSession } from "@/lib/auth-client";
import { useCart } from "@/store/use-cart";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import Link from "next/link";
import { ShoppingCart, Minus, Plus, Trash2, Loader2, ArrowRight, Package } from "lucide-react";

export default function CartPage() {
  const { data: session } = useSession();
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const setTotalItems = useCart((s) => s.setTotalItems);

  const loadCart = async () => {
    if (!session?.user?.id) return;
    try {
      const items = await getUserCart(session.user.id);
      setCartItems(items);
      setTotalItems(items.reduce((sum: number, i: any) => sum + i.quantity, 0));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (session?.user?.id) loadCart();
  }, [session]);

  const handleUpdateQty = async (itemId: string, newQty: number) => {
    setUpdatingId(itemId);
    try {
      if (newQty <= 0) {
        await removeFromCart(itemId);
        setCartItems((prev) => prev.filter((i) => i.id !== itemId));
        toast.success("Item removed from cart.");
      } else {
        await updateCartItemQuantity(itemId, newQty);
        setCartItems((prev) => prev.map((i) => (i.id === itemId ? { ...i, quantity: newQty } : i)));
      }
      const updated = newQty <= 0 ? cartItems.filter((i) => i.id !== itemId) : cartItems.map((i) => (i.id === itemId ? { ...i, quantity: newQty } : i));
      setTotalItems(updated.reduce((sum, i) => sum + i.quantity, 0));
    } catch {
      toast.error("Failed to update cart.");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleRemove = async (itemId: string) => {
    setUpdatingId(itemId);
    try {
      await removeFromCart(itemId);
      const updated = cartItems.filter((i) => i.id !== itemId);
      setCartItems(updated);
      setTotalItems(updated.reduce((sum, i) => sum + i.quantity, 0));
      toast.success("Item removed from cart.");
    } catch {
      toast.error("Failed to remove item.");
    } finally {
      setUpdatingId(null);
    }
  };

  const subtotal = cartItems.reduce((sum, i) => sum + i.quantity * i.product.price, 0);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="size-10 text-blue-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 space-y-6">
      <h1 className="text-3xl font-bold tracking-tight text-white">Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <Card className="bg-neutral-900/50 border-neutral-800">
          <CardContent className="py-16 text-center">
            <ShoppingCart className="size-16 text-neutral-600 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-white mb-2">Your cart is empty</h2>
            <p className="text-neutral-400 mb-6">Browse our catalog and add some components!</p>
            <Link href="/products">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white gap-2">
                <Package className="size-4" /> Browse Products
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-3">
            {cartItems.map((item) => (
              <Card key={item.id} className="bg-neutral-900/50 border-neutral-800">
                <CardContent className="py-4 px-5">
                  <div className="flex items-center gap-4">
                    {/* Product Image */}
                    <div className="size-16 rounded-lg bg-neutral-800 overflow-hidden shrink-0 border border-neutral-700">
                      {item.product.images?.[0] ? (
                        <img src={item.product.images[0]} alt="" className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Package className="size-6 text-neutral-600" />
                        </div>
                      )}
                    </div>

                    {/* Product Info */}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white truncate">{item.product.name}</p>
                      <p className="text-xs text-neutral-500">{item.product.category?.name}</p>
                      <p className="text-sm font-medium text-blue-400 mt-1">${item.product.price.toFixed(2)}</p>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        className="size-8 border-neutral-700"
                        onClick={() => handleUpdateQty(item.id, item.quantity - 1)}
                        disabled={updatingId === item.id}
                      >
                        <Minus className="size-3" />
                      </Button>
                      <span className="text-sm font-medium text-white w-6 text-center">{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="size-8 border-neutral-700"
                        onClick={() => handleUpdateQty(item.id, item.quantity + 1)}
                        disabled={updatingId === item.id}
                      >
                        <Plus className="size-3" />
                      </Button>
                    </div>

                    {/* Item Total */}
                    <p className="text-sm font-semibold text-white w-20 text-right">
                      ${(item.quantity * item.product.price).toFixed(2)}
                    </p>

                    {/* Remove */}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-red-500 hover:text-red-400 hover:bg-red-950/30 shrink-0"
                      onClick={() => handleRemove(item.id)}
                      disabled={updatingId === item.id}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div>
            <Card className="bg-neutral-900/50 border-neutral-800 sticky top-20">
              <CardContent className="py-6 space-y-4">
                <h2 className="text-lg font-semibold text-white">Order Summary</h2>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-neutral-400">
                    <span>Items ({cartItems.reduce((s, i) => s + i.quantity, 0)})</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-neutral-400">
                    <span>Shipping</span>
                    <span className="text-emerald-400">Free</span>
                  </div>
                  <div className="border-t border-neutral-800 pt-2 flex justify-between text-white font-semibold text-base">
                    <span>Total</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                </div>
                <Link href="/checkout" className="block">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white gap-2">
                    Proceed to Checkout <ArrowRight className="size-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}

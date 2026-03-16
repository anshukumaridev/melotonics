"use client";

import { useEffect, useState } from "react";
import { getUserCart } from "@/actions/cart";
import { getUserAddresses, addAddress } from "@/actions/address";
import { createOrder } from "@/actions/order";
import { useSession } from "@/lib/auth-client";
import { useCart } from "@/store/use-cart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Loader2, MapPin, Plus, CheckCircle2, Package, CreditCard, ArrowLeft } from "lucide-react";
import Link from "next/link";

type AddressForm = { name: string; phone: string; street: string; city: string; state: string; country: string; zipCode: string };
const emptyAddr: AddressForm = { name: "", phone: "", street: "", city: "", state: "", country: "", zipCode: "" };

export default function CheckoutPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const setTotalItems = useCart((s) => s.setTotalItems);
  const [step, setStep] = useState<1 | 2 | 3>(1); // 1=address, 2=review, 3=done
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [addresses, setAddresses] = useState<any[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [placing, setPlacing] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [addrForm, setAddrForm] = useState<AddressForm>(emptyAddr);
  const [savingAddr, setSavingAddr] = useState(false);
  const [orderId, setOrderId] = useState<string>("");

  useEffect(() => {
    if (!session?.user?.id) return;
    Promise.all([getUserCart(session.user.id), getUserAddresses(session.user.id)])
      .then(([cart, addrs]) => {
        setCartItems(cart);
        setAddresses(addrs);
        if (addrs.length > 0) setSelectedAddressId(addrs[0].id);
        if (cart.length === 0) router.push("/cart");
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [session]);

  const subtotal = cartItems.reduce((sum, i) => sum + i.quantity * i.product.price, 0);

  const handleAddAddress = async () => {
    if (!addrForm.name || !addrForm.phone || !addrForm.street || !addrForm.city || !addrForm.state || !addrForm.country || !addrForm.zipCode) {
      toast.error("Please fill in all address fields."); return;
    }
    if (!session?.user?.id) return;
    setSavingAddr(true);
    try {
      const addr = await addAddress(session.user.id, addrForm);
      setAddresses((prev) => [addr, ...prev]);
      setSelectedAddressId(addr.id);
      setShowAddForm(false);
      setAddrForm(emptyAddr);
      toast.success("Address saved.");
    } catch { toast.error("Failed to save address."); }
    finally { setSavingAddr(false); }
  };

  const handlePlaceOrder = async () => {
    if (!session?.user?.id || !selectedAddressId) return;
    setPlacing(true);
    try {
      const order = await createOrder(session.user.id, selectedAddressId);
      setOrderId(order.id);
      setTotalItems(0);
      setStep(3);
      toast.success("Order placed successfully!");
    } catch (err: any) {
      toast.error(err?.message || "Failed to place order.");
    } finally {
      setPlacing(false);
    }
  };

  if (loading) return <div className="min-h-[60vh] flex items-center justify-center"><Loader2 className="size-10 text-blue-500 animate-spin" /></div>;

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8 space-y-6">
      {/* Steps indicator */}
      <div className="flex items-center gap-2 text-sm">
        {[{ n: 1, l: "Shipping" }, { n: 2, l: "Review" }, { n: 3, l: "Confirmed" }].map((s, i) => (
          <div key={s.n} className="flex items-center gap-2">
            {i > 0 && <div className={`w-8 h-px ${step >= s.n ? "bg-blue-500" : "bg-neutral-700"}`} />}
            <div className={`size-7 rounded-full flex items-center justify-center text-xs font-bold ${step >= s.n ? "bg-blue-600 text-white" : "bg-neutral-800 text-neutral-500"}`}>
              {step > s.n ? "✓" : s.n}
            </div>
            <span className={`${step >= s.n ? "text-white" : "text-neutral-500"} font-medium`}>{s.l}</span>
          </div>
        ))}
      </div>

      {/* Step 1: Address Selection */}
      {step === 1 && (
        <div className="space-y-4">
          <h1 className="text-2xl font-bold text-white">Shipping Address</h1>

          {addresses.length > 0 && !showAddForm && (
            <div className="space-y-3">
              {addresses.map((addr) => (
                <Card
                  key={addr.id}
                  className={`cursor-pointer transition-all border-2 ${selectedAddressId === addr.id ? "border-blue-500 bg-blue-500/5" : "border-neutral-800 bg-neutral-900/50 hover:border-neutral-700"}`}
                  onClick={() => setSelectedAddressId(addr.id)}
                >
                  <CardContent className="py-4 px-5 flex items-start gap-3">
                    <MapPin className={`size-5 shrink-0 mt-0.5 ${selectedAddressId === addr.id ? "text-blue-400" : "text-neutral-500"}`} />
                    <div>
                      <p className="font-medium text-white">{addr.name}</p>
                      <p className="text-sm text-neutral-400">{addr.street}, {addr.city}, {addr.state}</p>
                      <p className="text-sm text-neutral-400">{addr.country} — {addr.zipCode}</p>
                      <p className="text-xs text-neutral-500 mt-1">📞 {addr.phone}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {!showAddForm ? (
            <Button variant="outline" className="border-neutral-700 gap-2" onClick={() => setShowAddForm(true)}>
              <Plus className="size-4" /> Add New Address
            </Button>
          ) : (
            <Card className="bg-neutral-900/50 border-neutral-800">
              <CardHeader><CardTitle className="text-white text-lg">New Address</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1"><Label className="text-neutral-400 text-xs">Full Name *</Label><Input value={addrForm.name} onChange={(e) => setAddrForm({ ...addrForm, name: e.target.value })} className="bg-neutral-900 border-neutral-800 h-9" /></div>
                  <div className="space-y-1"><Label className="text-neutral-400 text-xs">Phone *</Label><Input value={addrForm.phone} onChange={(e) => setAddrForm({ ...addrForm, phone: e.target.value })} className="bg-neutral-900 border-neutral-800 h-9" /></div>
                </div>
                <div className="space-y-1"><Label className="text-neutral-400 text-xs">Street Address *</Label><Input value={addrForm.street} onChange={(e) => setAddrForm({ ...addrForm, street: e.target.value })} className="bg-neutral-900 border-neutral-800 h-9" /></div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1"><Label className="text-neutral-400 text-xs">City *</Label><Input value={addrForm.city} onChange={(e) => setAddrForm({ ...addrForm, city: e.target.value })} className="bg-neutral-900 border-neutral-800 h-9" /></div>
                  <div className="space-y-1"><Label className="text-neutral-400 text-xs">State *</Label><Input value={addrForm.state} onChange={(e) => setAddrForm({ ...addrForm, state: e.target.value })} className="bg-neutral-900 border-neutral-800 h-9" /></div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1"><Label className="text-neutral-400 text-xs">Country *</Label><Input value={addrForm.country} onChange={(e) => setAddrForm({ ...addrForm, country: e.target.value })} className="bg-neutral-900 border-neutral-800 h-9" /></div>
                  <div className="space-y-1"><Label className="text-neutral-400 text-xs">ZIP Code *</Label><Input value={addrForm.zipCode} onChange={(e) => setAddrForm({ ...addrForm, zipCode: e.target.value })} className="bg-neutral-900 border-neutral-800 h-9" /></div>
                </div>
                <div className="flex gap-2 pt-2">
                  <Button variant="outline" className="border-neutral-700" onClick={() => setShowAddForm(false)}>Cancel</Button>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white" onClick={handleAddAddress} disabled={savingAddr}>
                    {savingAddr ? <Loader2 className="mr-2 size-4 animate-spin" /> : "Save Address"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="flex justify-between pt-4">
            <Link href="/cart"><Button variant="outline" className="border-neutral-700 gap-2"><ArrowLeft className="size-4" /> Back to Cart</Button></Link>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white" onClick={() => setStep(2)} disabled={!selectedAddressId}>Continue to Review</Button>
          </div>
        </div>
      )}

      {/* Step 2: Order Review */}
      {step === 2 && (
        <div className="space-y-4">
          <h1 className="text-2xl font-bold text-white">Review Your Order</h1>

          {/* Items */}
          <Card className="bg-neutral-900/50 border-neutral-800">
            <CardHeader><CardTitle className="text-white flex items-center gap-2"><Package className="size-5" /> Items ({cartItems.length})</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between py-2 border-b border-neutral-800 last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded bg-neutral-800 overflow-hidden shrink-0">
                      {item.product.images?.[0] && <img src={item.product.images[0]} alt="" className="w-full h-full object-cover" />}
                    </div>
                    <div>
                      <p className="text-sm text-white">{item.product.name}</p>
                      <p className="text-xs text-neutral-500">Qty: {item.quantity} × ${item.product.price.toFixed(2)}</p>
                    </div>
                  </div>
                  <p className="text-sm font-medium text-white">${(item.quantity * item.product.price).toFixed(2)}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Shipping */}
          <Card className="bg-neutral-900/50 border-neutral-800">
            <CardContent className="py-4 px-5 flex items-center gap-3">
              <MapPin className="size-5 text-blue-400 shrink-0" />
              <div>
                {(() => { const a = addresses.find((a) => a.id === selectedAddressId); return a ? <><p className="text-sm text-white">{a.name} — {a.phone}</p><p className="text-xs text-neutral-400">{a.street}, {a.city}, {a.state}, {a.country} {a.zipCode}</p></> : null; })()}
              </div>
            </CardContent>
          </Card>

          {/* Summary */}
          <Card className="bg-neutral-900/50 border-neutral-800">
            <CardContent className="py-4 px-5 space-y-2">
              <div className="flex justify-between text-sm text-neutral-400"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between text-sm text-neutral-400"><span>Shipping</span><span className="text-emerald-400">Free</span></div>
              <div className="border-t border-neutral-800 pt-2 flex justify-between text-white font-semibold text-base"><span>Total</span><span>${subtotal.toFixed(2)}</span></div>
            </CardContent>
          </Card>

          <div className="flex justify-between pt-4">
            <Button variant="outline" className="border-neutral-700 gap-2" onClick={() => setStep(1)}><ArrowLeft className="size-4" /> Back</Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white gap-2" onClick={handlePlaceOrder} disabled={placing}>
              {placing ? <Loader2 className="size-4 animate-spin" /> : <CreditCard className="size-4" />}
              {placing ? "Processing..." : "Place Order"}
            </Button>
          </div>
        </div>
      )}

      {/* Step 3: Confirmation */}
      {step === 3 && (
        <div className="text-center py-16 space-y-4">
          <CheckCircle2 className="size-20 text-emerald-400 mx-auto" />
          <h1 className="text-3xl font-bold text-white">Order Confirmed!</h1>
          <p className="text-neutral-400 max-w-md mx-auto">
            Your order has been placed successfully. You can track its status in your orders page.
          </p>
          {orderId && <p className="text-xs text-neutral-500 font-mono">Order ID: {orderId}</p>}
          <div className="flex items-center justify-center gap-4 pt-4">
            <Link href="/orders"><Button className="bg-blue-600 hover:bg-blue-700 text-white gap-2"><Package className="size-4" /> View Orders</Button></Link>
            <Link href="/products"><Button variant="outline" className="border-neutral-700">Continue Shopping</Button></Link>
          </div>
        </div>
      )}
    </div>
  );
}

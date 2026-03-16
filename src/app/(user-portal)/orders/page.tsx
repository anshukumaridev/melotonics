import { getUserOrders, requestCancellation, requestReturn } from "@/actions/order";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Package, Calendar, DollarSign } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { OrderActions } from "@/components/user/order-actions";

export default async function OrdersPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/login");
  }

  const orders = await getUserOrders(session.user.id);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "PENDING": return "bg-yellow-500/20 text-yellow-500 border-yellow-500/30";
      case "PROCESSING": return "bg-blue-500/20 text-blue-500 border-blue-500/30";
      case "SHIPPED": return "bg-indigo-500/20 text-indigo-500 border-indigo-500/30";
      case "DELIVERED": return "bg-emerald-500/20 text-emerald-500 border-emerald-500/30";
      case "CANCELLED": return "bg-red-500/20 text-red-500 border-red-500/30";
      case "RETURN_REQUESTED": return "bg-orange-500/20 text-orange-500 border-orange-500/30";
      case "RETURNED": return "bg-purple-500/20 text-purple-500 border-purple-500/30";
      case "CANCEL_REQUESTED": return "bg-amber-500/20 text-amber-500 border-amber-500/30";
      default: return "bg-neutral-500/20 text-neutral-400 border-neutral-500/30";
    }
  };

  return (
    <div className="container mx-auto max-w-5xl px-4 py-8">
      <div className="flex flex-col md:flex-row items-baseline justify-between gap-4 mb-8 border-b border-neutral-800 pb-6">
        <h1 className="text-3xl font-bold tracking-tight text-white">Order History</h1>
        <p className="text-neutral-400">View and manage your orders.</p>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-24 bg-neutral-900/30 rounded-2xl border border-neutral-800">
          <Package className="size-12 text-neutral-600 mx-auto mb-4" />
          <h3 className="text-xl font-medium text-neutral-300">No orders yet</h3>
          <p className="text-neutral-500 mt-2 mb-6">When you purchase components, they will appear here.</p>
          <Link href="/products">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">Browse Products</Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.id} className="bg-neutral-900/50 border border-neutral-800 rounded-2xl overflow-hidden">
              <div className="bg-neutral-900/80 border-b border-neutral-800 p-4 md:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-sm">
                  <div>
                    <p className="text-neutral-500 mb-1">Order Placed</p>
                    <p className="font-medium text-white flex items-center gap-2"><Calendar className="size-4 text-neutral-400" /> {new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-neutral-500 mb-1">Total</p>
                    <p className="font-medium text-white flex items-center gap-1"><DollarSign className="size-4 text-neutral-400" /> {order.totalPrice.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-neutral-500 mb-1">Order ID</p>
                    <p className="font-medium font-mono text-neutral-400">#{order.id.split('-')[0].toUpperCase()}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Badge variant="outline" className={`px-3 py-1 text-[13px] ${getStatusColor(order.status)}`}>
                    {order.status.replace(/_/g, " ")}
                  </Badge>
                </div>
              </div>

              <div className="p-4 md:p-6 divide-y divide-neutral-800/50">
                {order.orderItems.map((item) => (
                  <div key={item.id} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                    <div className="size-16 rounded-lg overflow-hidden bg-neutral-950 border border-neutral-800 shrink-0">
                      {item.product.images[0] ? (
                        <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                      ) : (
                        <Package className="size-6 m-auto h-full text-neutral-600" />
                      )}
                    </div>
                    <div className="flex-1 flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                      <div>
                        <Link href={`/shop/${item.product.slug}`} className="font-medium text-white hover:text-blue-400 transition-colors line-clamp-1">
                          {item.product.name}
                        </Link>
                        <p className="text-sm text-neutral-400 mt-1">Qty: {item.quantity} × ${(item.price).toFixed(2)}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Actions - Cancel / Return */}
              <OrderActions orderId={order.id} status={order.status} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

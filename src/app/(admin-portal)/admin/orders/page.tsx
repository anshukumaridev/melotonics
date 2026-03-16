"use client";

import { useEffect, useState } from "react";
import { getAdminOrders, updateOrderStatus, reviewCancellation, reviewReturn } from "@/actions/order";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { ShoppingCart, Loader2, CheckCircle, XCircle, Truck, PackageCheck, Eye, ChevronDown, ChevronUp } from "lucide-react";

const STATUS_OPTIONS = ["PENDING", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"] as const;

const statusStyle = (status: string) => {
  switch (status) {
    case "DELIVERED": return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
    case "PENDING": return "bg-amber-500/10 text-amber-400 border-amber-500/20";
    case "PROCESSING": return "bg-blue-500/10 text-blue-400 border-blue-500/20";
    case "SHIPPED": return "bg-indigo-500/10 text-indigo-400 border-indigo-500/20";
    case "CANCELLED": return "bg-red-500/10 text-red-400 border-red-500/20";
    default: return "bg-neutral-500/10 text-neutral-400 border-neutral-500/20";
  }
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const loadOrders = async () => {
    try {
      const data = await getAdminOrders();
      setOrders(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    try {
      await updateOrderStatus(orderId, newStatus as any);
      toast.success(`Order status updated to ${newStatus}`);
      loadOrders();
    } catch (err) {
      toast.error("Failed to update order status.");
    }
  };

  const handleCancellation = async (orderId: string, action: "APPROVED" | "REJECTED") => {
    try {
      await reviewCancellation(orderId, action);
      toast.success(`Cancellation ${action.toLowerCase()}`);
      loadOrders();
    } catch (err) {
      toast.error("Failed to review cancellation.");
    }
  };

  const handleReturn = async (orderId: string, action: "APPROVED" | "REJECTED") => {
    try {
      await reviewReturn(orderId, action);
      toast.success(`Return request ${action.toLowerCase()}`);
      loadOrders();
    } catch (err) {
      toast.error("Failed to review return.");
    }
  };

  if (loading) {
    return (
      <div className="h-[60vh] flex items-center justify-center">
        <Loader2 className="size-10 text-emerald-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Order Management</h1>
        <p className="text-neutral-400 mt-1">{orders.length} total orders across all users.</p>
      </div>

      {orders.length === 0 ? (
        <Card className="bg-neutral-900/50 border-neutral-800">
          <CardContent className="py-12 text-center">
            <ShoppingCart className="size-12 text-neutral-600 mx-auto mb-4" />
            <p className="text-neutral-400">No orders have been placed yet.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <Card key={order.id} className="bg-neutral-900/50 border-neutral-800 backdrop-blur-sm">
              <CardHeader className="pb-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div>
                      <CardTitle className="text-white text-sm font-mono">
                        #{order.id.slice(-8).toUpperCase()}
                      </CardTitle>
                      <CardDescription className="text-neutral-400 text-xs mt-1">
                        {order.user?.name || "Guest"} • {new Date(order.createdAt).toLocaleDateString()}
                      </CardDescription>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 flex-wrap">
                    <span className={`px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider rounded-full border ${statusStyle(order.status)}`}>
                      {order.status}
                    </span>
                    <span className="text-emerald-400 font-bold">${order.totalPrice.toFixed(2)}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-neutral-400 hover:text-white"
                      onClick={() => setExpandedId(expandedId === order.id ? null : order.id)}
                    >
                      {expandedId === order.id ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
                    </Button>
                  </div>
                </div>
              </CardHeader>

              {expandedId === order.id && (
                <CardContent className="space-y-6 border-t border-neutral-800 pt-4">
                  {/* Order Items */}
                  <div>
                    <h4 className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-3">Items</h4>
                    <div className="space-y-2">
                      {order.orderItems.map((item: any) => (
                        <div key={item.id} className="flex items-center justify-between py-2 px-3 bg-neutral-950/50 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className="size-8 rounded bg-neutral-800 border border-neutral-700 flex items-center justify-center shrink-0">
                              <ShoppingCart className="size-3 text-neutral-500" />
                            </div>
                            <div>
                              <p className="text-sm text-white">{item.product?.name || "Deleted Product"}</p>
                              <p className="text-[10px] text-neutral-500">Qty: {item.quantity}</p>
                            </div>
                          </div>
                          <span className="text-sm text-emerald-400 font-medium">${item.price.toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Status Update */}
                  <div>
                    <h4 className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-3">Update Status</h4>
                    <div className="flex flex-wrap gap-2">
                      {STATUS_OPTIONS.map((status) => (
                        <Button
                          key={status}
                          variant="outline"
                          size="sm"
                          disabled={order.status === status}
                          className={`text-xs ${order.status === status ? "opacity-50 cursor-not-allowed" : "border-neutral-700 hover:border-emerald-500 hover:text-emerald-400"}`}
                          onClick={() => handleStatusChange(order.id, status)}
                        >
                          {status}
                        </Button>
                      ))}
                    </div>
                  </div>

                  {/* Cancellation Request */}
                  {order.cancellation && order.cancellation.status === "PENDING" && (
                    <div className="p-4 bg-amber-500/5 border border-amber-500/20 rounded-lg">
                      <h4 className="text-sm font-semibold text-amber-400 mb-2">⚠️ Cancellation Requested</h4>
                      <p className="text-xs text-neutral-400 mb-3">Reason: {order.cancellation.reason}</p>
                      <div className="flex gap-2">
                        <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs" onClick={() => handleCancellation(order.id, "APPROVED")}>
                          <CheckCircle className="mr-1 size-3" /> Approve
                        </Button>
                        <Button size="sm" variant="outline" className="border-red-800 text-red-400 hover:bg-red-950/30 text-xs" onClick={() => handleCancellation(order.id, "REJECTED")}>
                          <XCircle className="mr-1 size-3" /> Reject
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* Return Request */}
                  {order.return && order.return.status === "PENDING" && (
                    <div className="p-4 bg-blue-500/5 border border-blue-500/20 rounded-lg">
                      <h4 className="text-sm font-semibold text-blue-400 mb-2">🔄 Return Requested</h4>
                      <p className="text-xs text-neutral-400 mb-3">Reason: {order.return.reason}</p>
                      <div className="flex gap-2">
                        <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs" onClick={() => handleReturn(order.id, "APPROVED")}>
                          <CheckCircle className="mr-1 size-3" /> Approve
                        </Button>
                        <Button size="sm" variant="outline" className="border-red-800 text-red-400 hover:bg-red-950/30 text-xs" onClick={() => handleReturn(order.id, "REJECTED")}>
                          <XCircle className="mr-1 size-3" /> Reject
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

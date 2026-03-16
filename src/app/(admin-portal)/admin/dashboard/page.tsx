"use client";

import { useEffect, useState } from "react";
import { getDashboardStats } from "@/actions/admin";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Users, ShoppingCart, DollarSign, Package, TrendingUp, Loader2, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export default function AdminDashboard() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      try {
        const data = await getDashboardStats();
        setStats(data);
      } catch (error) {
        console.error("Failed to load admin stats", error);
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, []);

  if (loading) {
    return (
      <div className="h-[60vh] flex items-center justify-center">
        <Loader2 className="size-10 text-emerald-500 animate-spin" />
      </div>
    );
  }

  const statCards = [
    {
      title: "Total Revenue",
      value: new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(stats?.totalRevenue || 0),
      icon: DollarSign,
      color: "text-emerald-400",
      bg: "bg-emerald-400/10",
      trend: "+12.5% from last month"
    },
    {
      title: "Active Orders",
      value: stats?.totalOrders || 0,
      icon: ShoppingCart,
      color: "text-blue-400",
      bg: "bg-blue-400/10",
      trend: "+4 new today"
    },
    {
      title: "Registered Users",
      value: stats?.totalUsers || 0,
      icon: Users,
      color: "text-purple-400",
      bg: "bg-purple-400/10",
      trend: "+18 this week"
    },
    {
      title: "Product Catalog",
      value: stats?.totalProducts || 0,
      icon: Package,
      color: "text-amber-400",
      bg: "bg-amber-400/10",
      trend: "4 low stock items"
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">System Overview</h1>
          <p className="text-neutral-400 mt-1">Real-time performance metrics and recent activities.</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, i) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="bg-neutral-900/50 border-neutral-800 backdrop-blur-sm">
              <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
                <CardTitle className="text-sm font-medium text-neutral-400">
                  {stat.title}
                </CardTitle>
                <div className={`p-2 rounded-lg ${stat.bg}`}>
                  <stat.icon className={`size-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                <div className="flex items-center text-xs text-neutral-500">
                  <TrendingUp className="mr-1 size-3 text-emerald-500" />
                  {stat.trend}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Orders Table */}
        <Card className="col-span-1 lg:col-span-2 bg-neutral-900/50 border-neutral-800 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-white">Recent Orders</CardTitle>
                <CardDescription className="text-neutral-400">Latest transactions from the public shop.</CardDescription>
              </div>
              <a href="/admin/orders" className="hidden sm:flex items-center text-sm border border-neutral-700 px-3 py-1.5 rounded-md text-neutral-300 hover:bg-neutral-800 transition-colors">View All <ArrowUpRight className="ml-2 size-3" /></a>
            </div>
          </CardHeader>
          <CardContent>
            {stats?.recentOrders?.length === 0 ? (
              <div className="py-8 text-center text-neutral-500 border border-dashed border-neutral-800 rounded-lg">
                No orders have been placed yet.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-neutral-400 uppercase bg-neutral-950/50 border-y border-neutral-800">
                    <tr>
                      <th className="px-4 py-3 font-medium">Order ID</th>
                      <th className="px-4 py-3 font-medium">Customer</th>
                      <th className="px-4 py-3 font-medium">Date</th>
                      <th className="px-4 py-3 font-medium">Amount</th>
                      <th className="px-4 py-3 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-800">
                    {stats.recentOrders.map((order: any) => (
                      <tr key={order.id} className="hover:bg-neutral-800/30 transition-colors">
                        <td className="px-4 py-4 font-mono text-xs text-neutral-300">
                          ...{order.id.slice(-6)}
                        </td>
                        <td className="px-4 py-4 text-neutral-200">
                          {order.user?.name || "Guest"}
                        </td>
                        <td className="px-4 py-4 text-neutral-400">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-4 py-4 font-medium text-emerald-400">
                          ${order.totalPrice.toFixed(2)}
                        </td>
                        <td className="px-4 py-4">
                          <span className={`px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider rounded-full border ${
                            order.status === "DELIVERED" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                            order.status === "PENDING" ? "bg-amber-500/10 text-amber-400 border-amber-500/20" :
                            order.status === "SHIPPED" ? "bg-blue-500/10 text-blue-400 border-blue-500/20" :
                            "bg-red-500/10 text-red-400 border-red-500/20"
                          }`}>
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Top Products */}
        <Card className="col-span-1 bg-neutral-900/50 border-neutral-800 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white">Top Performers</CardTitle>
            <CardDescription className="text-neutral-400">Most sold components by volume.</CardDescription>
          </CardHeader>
          <CardContent>
             {stats?.productPerformance?.length === 0 ? (
               <div className="py-8 text-center text-neutral-500 border border-dashed border-neutral-800 rounded-lg">
                Not enough sales data yet.
               </div>
             ) : (
               <div className="space-y-6">
                 {stats.productPerformance.map((item: any, i: number) => (
                   <div key={item.product?.id || i} className="flex items-center gap-4">
                     <div className="size-12 rounded-md bg-neutral-800 overflow-hidden shrink-0 border border-neutral-700">
                       {item.product?.images?.[0] ? (
                         <img src={item.product.images[0]} alt="" className="w-full h-full object-cover" />
                       ) : (
                         <div className="w-full h-full flex items-center justify-center text-neutral-600">
                           <Package className="size-5" />
                         </div>
                       )}
                     </div>
                     <div className="flex-1 min-w-0">
                       <p className="text-sm font-medium text-white truncate">
                         {item.product?.name || "Unknown Product"}
                       </p>
                       <p className="text-xs text-neutral-400 truncate mt-0.5">
                         {item.product?.sku || "N/A"}
                       </p>
                     </div>
                     <div className="text-right shrink-0">
                       <div className="text-sm font-bold text-emerald-400">{item.soldQuantity}</div>
                       <div className="text-[10px] text-neutral-500 uppercase tracking-wider">Sold</div>
                     </div>
                   </div>
                 ))}
               </div>
             )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

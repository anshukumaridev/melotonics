"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getDashboardStats() {
  const [
    totalUsers,
    totalOrders,
    totalRevenueRaw,
    totalProducts,
    recentOrders,
    topProductsRaw,
  ] = await Promise.all([
    prisma.user.count(),
    prisma.order.count(),
    prisma.order.aggregate({
      _sum: { totalPrice: true },
      where: { status: { not: "CANCELLED" } }, // revenue from non-cancelled orders
    }),
    prisma.product.count(),
    prisma.order.findMany({
      take: 5,
      include: { user: true, orderItems: { include: { product: true } } },
      orderBy: { createdAt: "desc" },
    }),
    // Advanced Product Performance Analytic: Group by sold quantity
    prisma.orderItem.groupBy({
      by: ["productId"],
      _sum: { quantity: true },
      orderBy: { _sum: { quantity: "desc" } },
      take: 5,
    }),
  ]);

  // Expand product details for top products
  const topProducts = await prisma.product.findMany({
    where: { id: { in: topProductsRaw.map((p) => p.productId) } },
  });

  const productPerformance = topProductsRaw.map((tp) => {
    const p = topProducts.find((prod) => prod.id === tp.productId);
    return {
      product: p,
      soldQuantity: tp._sum.quantity || 0,
    };
  });

  return {
    totalUsers,
    totalOrders,
    totalRevenue: totalRevenueRaw._sum.totalPrice || 0,
    totalProducts,
    recentOrders,
    productPerformance,
  };
}

export async function getAllUsers() {
  return prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
      image: true,
      _count: {
        select: { orders: true, reviews: true },
      },
    },
  });
}

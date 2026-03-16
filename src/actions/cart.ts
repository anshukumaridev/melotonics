"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function addToCart(userId: string, productId: string, quantity: number) {
  const existingCartItem = await prisma.cartItem.findFirst({
    where: { userId, productId },
  });

  if (existingCartItem) {
    const updated = await prisma.cartItem.update({
      where: { id: existingCartItem.id },
      data: { quantity: existingCartItem.quantity + quantity },
    });
    revalidatePath("/cart");
    return updated;
  }

  const newItem = await prisma.cartItem.create({
    data: { userId, productId, quantity },
  });
  revalidatePath("/cart");
  return newItem;
}

export async function updateCartItemQuantity(cartItemId: string, quantity: number) {
  if (quantity <= 0) {
    return removeFromCart(cartItemId);
  }

  const updated = await prisma.cartItem.update({
    where: { id: cartItemId },
    data: { quantity },
  });
  revalidatePath("/cart");
  return updated;
}

export async function removeFromCart(cartItemId: string) {
  const deleted = await prisma.cartItem.delete({
    where: { id: cartItemId },
  });
  revalidatePath("/cart");
  return deleted;
}

export async function getUserCart(userId: string) {
  return prisma.cartItem.findMany({
    where: { userId },
    include: {
      product: {
        include: { category: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });
}

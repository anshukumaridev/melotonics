"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function addReview(userId: string, productId: string, rating: number, comment?: string) {
  const review = await prisma.review.create({
    data: { userId, productId, rating, comment },
  });
  revalidatePath(`/products/${productId}`); // revalidate the specific product page later if needed
  revalidatePath("/products");
  return review;
}

export async function getProductReviews(productId: string) {
  return prisma.review.findMany({
    where: { productId },
    include: { user: true },
    orderBy: { createdAt: "desc" },
  });
}

export async function deleteReview(reviewId: string, productId: string) {
  const review = await prisma.review.delete({
    where: { id: reviewId },
  });
  revalidatePath(`/products/${productId}`);
  return review;
}

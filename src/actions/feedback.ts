"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function submitFeedback(userId: string, message: string, rating?: number) {
  const feedback = await prisma.feedback.create({
    data: { userId, message, rating },
  });
  revalidatePath("/admin/feedbacks");
  return feedback;
}

export async function getFeedbacks() {
  return prisma.feedback.findMany({
    include: { user: true },
    orderBy: { createdAt: "desc" },
  });
}

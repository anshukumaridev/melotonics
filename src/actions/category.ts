"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createCategory(data: { name: string; slug: string; description?: string }) {
  const category = await prisma.category.create({ data });
  revalidatePath("/admin/categories");
  return category;
}

export async function updateCategory(id: string, data: { name?: string; slug?: string; description?: string }) {
  const category = await prisma.category.update({
    where: { id },
    data,
  });
  revalidatePath("/admin/categories");
  return category;
}

export async function deleteCategory(id: string) {
  const category = await prisma.category.delete({ where: { id } });
  revalidatePath("/admin/categories");
  return category;
}

export async function getCategories() {
  return prisma.category.findMany({
    orderBy: { name: "asc" },
  });
}

export async function getCategoryBySlug(slug: string) {
  return prisma.category.findUnique({
    where: { slug },
  });
}

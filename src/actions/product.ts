"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createProduct(data: {
  name: string;
  slug: string;
  description: string;
  price: number;
  stock: number;
  categoryId: string;
  images: string[];
}) {
  const product = await prisma.product.create({ data });
  revalidatePath("/admin/products");
  revalidatePath("/products");
  return product;
}

export async function updateProduct(
  id: string,
  data: Partial<{
    name: string;
    slug: string;
    description: string;
    price: number;
    stock: number;
    categoryId: string;
    images: string[];
  }>
) {
  const product = await prisma.product.update({
    where: { id },
    data,
  });
  revalidatePath("/admin/products");
  revalidatePath(`/products/${product.slug}`);
  revalidatePath("/products");
  return product;
}

export async function deleteProduct(id: string) {
  const product = await prisma.product.delete({ where: { id } });
  revalidatePath("/admin/products");
  revalidatePath("/products");
  return product;
}

export async function getProducts(options?: { categoryId?: string; search?: string }) {
  const where: any = {};
  
  if (options?.categoryId) {
    where.categoryId = options.categoryId;
  }
  
  if (options?.search) {
    where.OR = [
      { name: { contains: options.search, mode: "insensitive" } },
      { description: { contains: options.search, mode: "insensitive" } },
    ];
  }

  return prisma.product.findMany({
    where,
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });
}

export async function getProductById(id: string) {
  return prisma.product.findUnique({
    where: { id },
    include: {
      category: true,
      reviews: { include: { user: true } },
    },
  });
}

export async function getProductBySlug(slug: string) {
  return prisma.product.findUnique({
    where: { slug },
    include: {
      category: true,
      reviews: { include: { user: true } },
    },
  });
}

export async function getRelatedProducts(categoryId: string, excludeProductId: string) {
  return prisma.product.findMany({
    where: { 
      categoryId,
      id: { not: excludeProductId }
    },
    take: 4,
    include: { category: true },
  });
}

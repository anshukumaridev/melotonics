"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function addAddress(
  userId: string,
  data: {
    name: string;
    phone: string;
    street: string;
    city: string;
    state: string;
    country: string;
    zipCode: string;
  }
) {
  const address = await prisma.address.create({
    data: {
      ...data,
      userId,
    },
  });
  revalidatePath("/checkout");
  revalidatePath("/profile");
  return address;
}

export async function getUserAddresses(userId: string) {
  return prisma.address.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
}

export async function deleteAddress(addressId: string) {
  const address = await prisma.address.delete({
    where: { id: addressId },
  });
  revalidatePath("/checkout");
  revalidatePath("/profile");
  return address;
}

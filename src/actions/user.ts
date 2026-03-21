"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { ProfileUpdateSchema } from "@/lib/validations";
import { UserRole } from "@/app/generated/prisma/client";

export async function updateProfile(userId: string, rawData: { name?: string; image?: string }) {
  const data = ProfileUpdateSchema.parse(rawData);

  const updatedUser = await prisma.user.update({
    where: { id: userId },
    data,
  });

  revalidatePath("/profile");
  return updatedUser;
}

export async function updateUserRole(adminId: string, targetUserId: string, newRole: UserRole) {
  const user = await prisma.user.update({
    where: { id: targetUserId },
    data: { role: newRole },
  });

  revalidatePath("/admin/users");
  return user;
}

export async function promoteToAdmin(email: string) {
  const user = await prisma.user.update({
    where: { email },
    data: { role: "ADMIN" },
  });
  return user;
}

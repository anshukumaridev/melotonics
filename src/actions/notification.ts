"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { sendPushNotification } from "@/lib/push";

export async function sendBroadcastNotification(adminId: string, title: string, message: string) {

  await sendPushNotification(title, message);

  revalidatePath("/admin/notifications");
}

export async function sendUserNotification(adminId: string, userId: string, title: string, message: string) {
  const notification = await prisma.notification.create({
    data: {
      admin: { connect: { id: adminId } },
      user: { connect: { id: userId } },
      title,
      message,
    },
  });
  
  revalidatePath("/notifications");
  return notification;
}

export async function getUserNotifications(userId: string) {
  return prisma.notification.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
}

export async function markNotificationAsRead(id: string) {
  const notification = await prisma.notification.update({
    where: { id },
    data: { read: true },
  });
  revalidatePath("/notifications");
  return notification;
}

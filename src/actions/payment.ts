"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { PaymentMethod, PaymentStatus } from "@/app/generated/prisma/client";

export async function createPayment(orderId: string, amount: number, method: PaymentMethod) {
  const payment = await prisma.payment.create({
    data: {
      orderId,
      amount,
      method,
      status: "PENDING",
    },
  });
  
  revalidatePath(`/orders/${orderId}`);
  return payment;
}

export async function updatePaymentStatus(paymentId: string, orderId: string, status: PaymentStatus) {
  const payment = await prisma.payment.update({
    where: { id: paymentId },
    data: { status },
  });
  
  // If payment succeeded, automatically transition order to PROCESSING
  if (status === "SUCCESS") {
    await prisma.order.update({
      where: { id: orderId },
      data: { status: "PROCESSING" },
    });
  }

  revalidatePath(`/orders/${orderId}`);
  revalidatePath("/admin/orders");
  return payment;
}

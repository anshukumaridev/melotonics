"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { OrderStatus } from "@/app/generated/prisma/client";

export async function createOrder(userId: string, addressId: string) {
  // 1. Fetch user's cart
  const cartItems = await prisma.cartItem.findMany({
    where: { userId },
    include: { product: true },
  });

  if (cartItems.length === 0) {
    throw new Error("Cart is empty");
  }

  // 2. Calculate Total Price
  const totalPrice = cartItems.reduce((total, item) => total + item.quantity * item.product.price, 0);

  // 3. Create the Order with nested OrderItems and clear the cart in a transaction
  const [order] = await prisma.$transaction([
    prisma.order.create({
      data: {
        userId,
        addressId,
        totalPrice,
        orderItems: {
          create: cartItems.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.product.price, // Lock in the price at checkout
          })),
        },
      },
    }),
    prisma.cartItem.deleteMany({
      where: { userId },
    }),
  ]);

  revalidatePath("/cart");
  revalidatePath("/orders");
  return order;
}

export async function createOrderFromClient(userId: string, items: { productId: string; quantity: number; price: number }[]) {
  // Find or create dummy address for the order since we skipped the shipping UI
  let address = await prisma.address.findFirst({ where: { userId }});
  if (!address) {
    address = await prisma.address.create({
      data: { userId, name: "Customer", phone: "000-000-0000", street: "123 Maker Road", city: "San Jose", state: "CA", country: "United States", zipCode: "95131" }
    });
  }

  const totalPrice = items.reduce((total, item) => total + item.quantity * item.price, 0);

  const [order] = await prisma.$transaction([
    prisma.order.create({
      data: {
        userId,
        addressId: address.id,
        totalPrice,
        orderItems: {
          create: items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price,
          })),
        },
      },
    }),
  ]);

  revalidatePath("/orders");
  revalidatePath("/admin/orders");
  return order;
}

export async function getUserOrders(userId: string) {
  return prisma.order.findMany({
    where: { userId },
    include: {
      orderItems: { include: { product: true } },
      address: true,
      payment: true,
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function updateOrderStatus(orderId: string, status: OrderStatus) {
  const order = await prisma.order.update({
    where: { id: orderId },
    data: { status },
  });
  revalidatePath("/admin/orders");
  revalidatePath("/orders");
  return order;
}

export async function requestCancellation(orderId: string, reason: string) {
  const cancellation = await prisma.cancellation.create({
    data: { orderId, reason },
  });
  revalidatePath("/orders");
  revalidatePath(`/orders/${orderId}`);
  return cancellation;
}

export async function requestReturn(orderId: string, reason: string) {
  const returnReq = await prisma.returnRequest.create({
    data: { orderId, reason },
  });
  revalidatePath("/orders");
  revalidatePath(`/orders/${orderId}`);
  return returnReq;
}

export async function getAdminOrders() {
  return prisma.order.findMany({
    include: {
      user: true,
      orderItems: { include: { product: true } },
      address: true,
      payment: true,
      cancellation: true,
      return: true,
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function reviewCancellation(orderId: string, action: "APPROVED" | "REJECTED") {
  const cancellation = await prisma.cancellation.update({
    where: { orderId },
    data: { status: action },
  });

  if (action === "APPROVED") {
    await updateOrderStatus(orderId, "CANCELLED");
  }

  revalidatePath("/admin/orders");
  revalidatePath(`/orders/${orderId}`);
  return cancellation;
}

export async function reviewReturn(orderId: string, action: "APPROVED" | "REJECTED") {
  const returnReq = await prisma.returnRequest.update({
    where: { orderId },
    data: { status: action },
  });

  revalidatePath("/admin/orders");
  revalidatePath(`/orders/${orderId}`);
  return returnReq;
}

export async function generateInvoiceHTML(orderId: string) {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { orderItems: { include: { product: true } }, address: true, user: true },
  });

  if (!order) throw new Error("Order not found");

  // In a real production scenario, this string is passed to an HTML-to-PDF library (e.g. puppeteer or react-pdf)
  // Or served via an API route `GET /api/invoice/[id]` with `Content-Type: text/html`
  return `
    <html>
      <body style="font-family: sans-serif; padding: 20px;">
        <h1>Melotonics Invoice</h1>
        <p>Order ID: ${order.id}</p>
        <p>Date: ${order.createdAt.toDateString()}</p>
        <h3>Billed To:</h3>
        <p>${order.user.name}<br>${order.address.street}, ${order.address.city}, ${order.address.country}</p>
        <table style="width: 100%; text-align: left; margin-top: 20px;">
          <tr><th>Item</th><th>Qty</th><th>Price</th></tr>
          ${order.orderItems.map(item => `<tr><td>${item.product.name}</td><td>${item.quantity}</td><td>$${item.price}</td></tr>`).join("")}
        </table>
        <h2 style="margin-top: 20px;">Total: $${order.totalPrice}</h2>
      </body>
    </html>
  `;
}

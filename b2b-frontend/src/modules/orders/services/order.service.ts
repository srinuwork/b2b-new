import { writeClient } from "@/sanity/lib/write-client";
import { client } from "@/sanity/lib/client";

import { ordersQuery } from "../queries/order.queries";

export async function createOrder(data: any) {
  return await writeClient.create({
    _type: "order",

    customerName: data.customerName,
    email: data.email,
    phone: data.phone,
    address: data.address,

    totalAmount: data.totalAmount,

    status: "pending",

    items: data.items,
  });
}

export async function getOrders() {
  return await client.fetch(ordersQuery);
}

export async function updateOrderStatus(
  id: string,
  status: string
) {
  return await writeClient
    .patch(id)
    .set({
      status,
    })
    .commit();
}
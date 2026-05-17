import { NextResponse } from "next/server";

import { getOrders } from "@/modules/orders/services/order.service";

export async function GET() {
  try {
    const orders = await getOrders();

    return NextResponse.json(orders);
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { error: "Failed to fetch orders" },
      { status: 500 }
    );
  }
}
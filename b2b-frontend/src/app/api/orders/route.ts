import { NextResponse } from "next/server";
import { createOrder } from "@/modules/orders/services/order.service";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const order = await createOrder(body);

    return NextResponse.json(order);
  } catch (error) {
    console.error("Order Creation Error:", error);
    return NextResponse.json(
      { error: "Failed to create order" },
      { status: 500 }
    );
  }
}
import { NextResponse } from "next/server";
import { updateOrderStatus } from "@/modules/orders/services/order.service";

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { status } = await req.json();

    if (!id || !status) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const updatedOrder = await updateOrderStatus(id, status);
    return NextResponse.json(updatedOrder);
  } catch (error) {
    console.error("Update Order Status Error:", error);
    return NextResponse.json(
      { error: "Failed to update order status" },
      { status: 500 }
    );
  }
}

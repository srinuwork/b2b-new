"use client";

import { useEffect, useState } from "react";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);

  async function fetchOrders() {
    const res = await fetch("/api/orders-list");

    const data = await res.json();

    setOrders(data);
  }

  useEffect(() => {
    fetchOrders();
  }, []);

  async function updateStatus(
    id: string,
    status: string
  ) {
    const res = await fetch(
      `/api/orders/${id}`,
      {
        method: "PUT",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify({
          status,
        }),
      }
    );

    if (res.ok) {
      fetchOrders();
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6" style={{ color: 'black' }}>
        Orders
      </h1>

      <div className="space-y-6" style={{ color: 'black' }}>
        {orders.map((order: any) => (
          <div
            key={order._id}
            className="border rounded p-6 bg-white"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-xl font-semibold" >
                  {order.customerName}
                </h2>

                <p>{order.email}</p>

                <p>{order.phone}</p>
              </div>

              <div>
                <select
                  value={order.status}
                  onChange={(e) =>
                    updateStatus(
                      order._id,
                      e.target.value
                    )
                  }
                  className="border p-2 rounded"
                >
                  <option value="pending">
                    Pending
                  </option>

                  <option value="completed">
                    Completed
                  </option>

                  <option value="cancelled">
                    Cancelled
                  </option>
                </select>
              </div>
            </div>

            <div className="mb-4">
              <h3 className="font-semibold mb-2">
                Items
              </h3>

              <div className="space-y-2">
                {order.items.map(
                  (
                    item: any,
                    index: number
                  ) => (
                    <div
                      key={index}
                      className="flex justify-between text-sm"
                    >
                      <span>
                        {item.productName} ×{" "}
                        {item.quantity}
                      </span>

                      <span>
                        ₹{" "}
                        {item.price *
                          item.quantity}
                      </span>
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="border-t pt-4 flex justify-between">
              <p className="font-semibold">
                Total
              </p>

              <p className="font-bold">
                ₹ {order.totalAmount}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
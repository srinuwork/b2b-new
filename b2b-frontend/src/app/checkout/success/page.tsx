import Link from "next/link";

export default function SuccessPage() {
  return (
    <div className="text-center py-20">
      <h1 className="text-4xl font-bold mb-4">
        Order Placed Successfully 🎉
      </h1>

      <p className="mb-6">
        Thank you for your purchase.
      </p>

      <Link
        href="/products"
        className="bg-black text-white px-6 py-3 rounded"
      >
        Continue Shopping
      </Link>
    </div>
  );
}
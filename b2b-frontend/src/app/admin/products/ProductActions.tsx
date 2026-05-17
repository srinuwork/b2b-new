"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

interface ProductActionsProps {
  productId: string;
  productSlug: string;
}

export default function ProductActions({ productId, productSlug }: ProductActionsProps) {
  const router = useRouter();

  async function handleDelete() {
    const confirmed = confirm("Are you sure you want to delete this product? This action cannot be undone.");

    if (confirmed) {
      try {
        const res = await fetch(`/api/products/${productId}`, {
          method: "DELETE",
        });

        if (res.ok) {
          alert("Product deleted successfully");
          router.refresh();
        } else {
          alert("Failed to delete product");
        }
      } catch (error) {
        console.error("Delete error:", error);
        alert("An error occurred while deleting the product");
      }
    }
  }

  return (
    <div className="flex gap-3 mt-6">
      <Link
        href={`/admin/products/${productSlug}/edit`}
        className="flex-1 bg-slate-900 hover:bg-slate-800 text-white py-3 rounded-2xl font-bold text-sm transition-colors active:scale-95 text-center flex items-center justify-center"
      >
        Edit
      </Link>

      <button
        onClick={handleDelete}
        className="px-4 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-2xl transition-colors active:scale-95"
        title="Delete Product"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </div>
  );
}

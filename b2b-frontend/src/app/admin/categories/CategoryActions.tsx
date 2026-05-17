"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

interface CategoryActionsProps {
  categoryId: string;
  categorySlug: string;
}

export default function CategoryActions({ categoryId, categorySlug }: CategoryActionsProps) {
  const router = useRouter();

  async function handleDelete() {
    const confirmed = confirm("Are you sure you want to delete this category? This action cannot be undone.");

    if (confirmed) {
      try {
        const res = await fetch(`/api/categories/${categoryId}`, {
          method: "DELETE",
        });

        if (res.ok) {
          alert("Category deleted successfully");
          router.refresh();
        } else {
          alert("Failed to delete category");
        }
      } catch (error) {
        console.error("Delete error:", error);
        alert("An error occurred while deleting the category");
      }
    }
  }

  return (
    <div className="flex gap-2">
      <Link
        href={`/admin/categories/${categorySlug}/edit`}
        className="bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-xl font-bold text-xs transition-colors active:scale-95"
      >
        Edit
      </Link>

      <button
        onClick={handleDelete}
        className="px-3 py-2 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-xl transition-colors active:scale-95"
        title="Delete Category"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </div>
  );
}

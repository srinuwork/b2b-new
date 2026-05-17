"use client";

import { useEffect, useState } from "react";

export default function EditCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const [id, setId] = useState("");
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateSlug = () => {
    const generated = title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "");
    setSlug(generated);
  };

  useEffect(() => {
    async function loadCategory() {
      const { slug: targetSlug } = await params;
      try {
        const res = await fetch("/api/categories");
        const categories = await res.json();
        const category = categories.find((item: any) => item.slug === targetSlug);

        if (category) {
          setId(category._id);
          setTitle(category.title);
          setSlug(category.slug);
        } else {
          setError("Category not found");
        }
      } catch (err) {
        console.error("Failed to load category:", err);
        setError("An error occurred while loading the category");
      }
    }
    loadCategory();
  }, [params]);

  async function handleSubmit(e: any) {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`/api/categories/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, slug }),
      });

      if (res.ok) {
        alert("Category Updated Successfully");
        window.location.href = "/admin/categories";
      } else {
        const errData = await res.json();
        alert(`Error: ${errData.error || "Failed to update category"}`);
      }
    } catch (err) {
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-2xl bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
      <h1 className="text-3xl font-black text-slate-900 mb-8 tracking-tight">
        Edit <span className="text-orange-500">Category</span>
      </h1>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl mb-6 text-sm font-medium">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Category Title</label>
          <input
            type="text"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all text-slate-900 font-medium"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Category Slug</label>
          <div className="flex gap-2">
            <input
              type="text"
              className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all text-slate-900 font-medium"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              required
            />
            <button
              type="button"
              onClick={generateSlug}
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-3 rounded-xl font-bold transition-all text-sm whitespace-nowrap"
            >
              Generate
            </button>
          </div>
        </div>

        <div className="pt-4">
          <button
            type="submit"
            disabled={loading}
            className="bg-slate-900 text-white px-10 py-4 rounded-xl font-black hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10 active:scale-[0.98] disabled:opacity-50"
          >
            {loading ? "Updating..." : "Update Category"}
          </button>
        </div>
      </form>
    </div>
  );
}

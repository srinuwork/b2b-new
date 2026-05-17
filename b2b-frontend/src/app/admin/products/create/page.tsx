"use client";

import { useState, useEffect } from "react";
import { client } from "@/sanity/lib/client";
import ImageUpload from "../ImageUpload";

export default function CreateProductPage() {
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [stock, setStock] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateSlug = () => {
    const generated = name
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "");
    setSlug(generated);
  };

  useEffect(() => {
    async function fetchCategories() {
      try {
        console.log("Fetching categories from Sanity...");
        const query = `*[_type == "category"]{ _id, title }`;
        const data = await client.fetch(query);
        console.log("Categories fetched:", data);
        if (!data || data.length === 0) {
          setError("No categories found in Sanity.");
        }
        setCategories(data || []);
      } catch (err: any) {
        console.error("CRITICAL: Failed to fetch categories:", err);
        setError(`Failed to fetch categories: ${err.message || "Unknown error"}`);
      }
    }
    fetchCategories();
  }, []);

  async function handleSubmit(e: any) {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("slug", slug);
      formData.append("price", price);
      formData.append("category", category);
      formData.append("stock", stock);
      formData.append("description", description);
      if (image) {
        formData.append("image", image);
      }

      const res = await fetch("/api/products", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        alert("Product Created Successfully!");
        window.location.href = "/admin/products";
      } else {
        const errorData = await res.json();
        alert(`Error: ${errorData.error || "Failed to create product"}`);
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
        Create New <span className="text-orange-500">Product</span>
      </h1>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl mb-6 text-sm font-medium flex items-center gap-2">
          <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Product Name</label>
          <input
            type="text"
            placeholder="e.g. Premium Wireless Mouse"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all text-slate-900 placeholder:text-slate-400 font-medium"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Product Slug</label>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="premium-wireless-mouse"
              className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all text-slate-900 placeholder:text-slate-400 font-medium"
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Price (USD)</label>
            <input
              type="number"
              placeholder="0.00"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all text-slate-900 placeholder:text-slate-400 font-medium"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Stock Quantity</label>
            <input
              type="number"
              placeholder="0"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all text-slate-900 placeholder:text-slate-400 font-medium"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              required
            />
          </div>
        </div>

        <ImageUpload onFileSelect={(file) => setImage(file)} />

        <div className="space-y-2">
          <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Category</label>
          <select
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all text-slate-900 font-medium appearance-none cursor-pointer"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          >
            <option value="">Select a category</option>
            {categories.map((cat) => (
              <option key={cat._id} value={cat._id}>
                {cat.title}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Description</label>
          <textarea
            placeholder="Describe your product..."
            rows={4}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all text-slate-900 placeholder:text-slate-400 font-medium"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>
        </div>

        <div className="pt-4 flex flex-col md:flex-row gap-4">
          <button
            type="submit"
            disabled={loading}
            className="bg-slate-900 text-white px-10 py-4 rounded-xl font-black hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Creating..." : "Create Product"}
          </button>

          <button
            type="button"
            onClick={async () => {
              setLoading(true);
              try {
                const testData = {
                  name: "Test Product " + Date.now(),
                  price: 99,
                  stock: 10,
                  description: "This is a test product created to verify Sanity connection.",
                };
                const res = await fetch("/api/products", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify(testData),
                });
                if (res.ok) alert("Test Product Saved to Sanity!");
                else {
                  const err = await res.json();
                  alert("Test failed: " + (err.details || err.error));
                }
              } catch (err: any) {
                alert("Connection failed: " + err.message);
              } finally {
                setLoading(false);
              }
            }}
            className="bg-orange-50 text-orange-600 border border-orange-200 px-6 py-4 rounded-xl font-black hover:bg-orange-100 transition-all"
          >
            Seed Test Data
          </button>
        </div>
      </form>
    </div>
  );
}
"use client";

import { useState } from "react";

import ProductCard from "./ProductCard";
import SearchBar from "./SearchBar";

export default function ProductsPageClient({
  products,
}: {
  products: any[];
}) {
  const [search, setSearch] = useState("");

  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const categories = [
    "All",
    ...new Set(
      products.map(
        (product) =>
          product.category?.title
      )
    ),
  ];

  const filteredProducts = products.filter(
    (product) => {
      const matchesSearch =
        product.title
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === "All"
          ? true
          : product.category?.title ===
            selectedCategory;

      return (
        matchesSearch && matchesCategory
      );
    }
  );

  return (
    <div className="responsive-container py-8 sm:py-12">

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
          Our <span className="text-primary">Products</span>
        </h1>
        <div className="w-full md:w-96">
          <SearchBar
            search={search}
            setSearch={setSearch}
          />
        </div>
      </div>

      {/* CATEGORY FILTERS - Swiggy style horizontal scroll on mobile */}
      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-4 mb-8 -mx-4 px-4 sm:mx-0 sm:px-0 flex-nowrap sm:flex-wrap">
        {categories.map((category: any) => (
          <button
            key={category}
            onClick={() =>
              setSelectedCategory(category)
            }
            className={`whitespace-nowrap px-6 py-2.5 rounded-full border text-sm font-bold transition-all duration-300 ${
            selectedCategory === category
                ? "bg-primary text-white border-primary shadow-lg shadow-primary/20 scale-105"
                : "bg-secondary text-foreground border-border hover:border-primary/50 hover:text-primary"
            }`}

          >
            {category}
          </button>
        ))}
      </div>

      {/* PRODUCTS GRID */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-20 bg-muted rounded-[2rem] border-2 border-dashed border-border">
          <p className="text-xl font-bold text-muted-foreground">No products found in this category</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
            />
          ))}
        </div>
      )}

    </div>
  );
}
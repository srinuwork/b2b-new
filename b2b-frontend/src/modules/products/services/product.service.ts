import { client } from "@/sanity/lib/client";
import { writeClient } from "@/sanity/lib/write-client";
import { productsQuery, categoriesQuery } from "../queries/product.queries";

export async function getProducts() {
  return await client.fetch(productsQuery, {}, { next: { revalidate: 0 } });
}

export async function getCategories() {
  return await client.fetch(categoriesQuery, {}, { next: { revalidate: 0 } });
}

export async function createProduct(data: any) {
  const slug = data.slug || data.name.toLowerCase().replace(/\s+/g, '-').slice(0, 200);
  
  return await writeClient.create({
    _type: "product",
    title: data.name,
    slug: {
      _type: "slug",
      current: slug,
    },
    price: Number(data.price),
    stock: Number(data.stock || 0),
    description: data.description || "",
    category: data.category ? {
      _type: "reference",
      _ref: data.category,
    } : undefined,
    image: data.imageAssetId ? {
      _type: "image",
      asset: {
        _type: "reference",
        _ref: data.imageAssetId,
      },
    } : undefined,
  });
}
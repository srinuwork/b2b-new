import { writeClient } from "@/sanity/lib/write-client";

export interface Product {
  _id: string;
  name: string;
  price: number;
  image: string;
  category?: string;
}

export async function updateProduct(id: string, data: any) {
  return await writeClient
    .patch(id)
    .set({
      title: data.name,
      slug: data.slug ? {
        _type: "slug",
        current: data.slug
      } : undefined,
      price: Number(data.price),
      stock: Number(data.stock || 0),
      description: data.description || "",
      category: data.category ? {
        _type: "reference",
        _ref: data.category
      } : undefined,
      image: data.imageAssetId ? {
        _type: "image",
        asset: {
          _type: "reference",
          _ref: data.imageAssetId,
        },
      } : undefined,
    })
    .commit();
}

export async function deleteProduct(id: string) {
  return await writeClient.delete(id);
}
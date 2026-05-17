import { writeClient } from "@/sanity/lib/write-client";

export async function updateCategory(id: string, data: { title: string; slug?: string }) {
  return await writeClient
    .patch(id)
    .set({
      title: data.title,
      slug: data.slug ? {
        _type: "slug",
        current: data.slug
      } : undefined,
    })
    .commit();
}

export async function deleteCategory(id: string) {
  return await writeClient.delete(id);
}

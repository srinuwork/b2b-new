import { client } from "@/sanity/lib/client";
import { writeClient } from "@/sanity/lib/write-client";

export const categoriesQuery = `*[_type == "category"]{
  _id,
  title,
  "slug": slug.current
}`;

export async function getCategories() {
  return await client.fetch(categoriesQuery, {}, { next: { revalidate: 0 } });
}

export async function createCategory(data: { title: string; slug?: string }) {
  const slug = data.slug || data.title.toLowerCase().replace(/\s+/g, '-').slice(0, 200);
  
  return await writeClient.create({
    _type: "category",
    title: data.title,
    slug: {
      _type: "slug",
      current: slug,
    },
  });
}

import { client } from "@/sanity/lib/client";

export const productsQuery = `*[_type == "product"]{
  _id,
  "name": title,
  "slug": slug.current,
  price,
  stock,
  description,
  "image": image.asset->url,
  "category": category->title,
  "categoryId": category._ref
}`;

export const categoriesQuery = `*[_type == "category"]{
  _id,
  title
}`;
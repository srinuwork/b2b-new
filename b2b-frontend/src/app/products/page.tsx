import { client } from "@/sanity/lib/client";

import ProductsPageClient from "@/components/ProductsPageClient";

async function getProducts() {
  const query = `
*[_type == "product"]{
  ...,
  category->{
    title,
    slug
  }
}
`;

  return await client.fetch(query);
}

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <ProductsPageClient
      products={products}
    />
  );
}
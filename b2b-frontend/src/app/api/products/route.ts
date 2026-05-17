import { NextResponse } from "next/server";
import { createProduct, getProducts } from "@/modules/products/services/product.service";
import { writeClient } from "@/sanity/lib/write-client";

export async function GET() {
  try {
    const products = await getProducts();
    return NextResponse.json(products);
  } catch (error: any) {
    return NextResponse.json(
      { error: "Failed to fetch products", details: error?.message || String(error) },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const contentType = req.headers.get("content-type") || "";
    let data: any = {};
    let imageAssetId: string | undefined;

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      
      data = {
        name: formData.get("name"),
        slug: formData.get("slug"),
        price: formData.get("price"),
        stock: formData.get("stock"),
        description: formData.get("description"),
        category: formData.get("category"),
      };

      const imageFile = formData.get("image") as File;
      if (imageFile && imageFile.size > 0) {
        const asset = await writeClient.assets.upload("image", imageFile);
        imageAssetId = asset._id;
      }
    } else {
      data = await req.json();
    }

    const product = await createProduct({ ...data, imageAssetId });
    return NextResponse.json(product);
  } catch (error: any) {
    console.error("API ERROR:", error);
    return NextResponse.json(
      { error: "Failed to create product", details: error?.message || String(error) },
      { status: 500 }
    );
  }
}
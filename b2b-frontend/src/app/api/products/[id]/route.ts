import { NextResponse } from "next/server";
import { updateProduct, deleteProduct } from "@/modules/products/models/product.model";
import { writeClient } from "@/sanity/lib/write-client";

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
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

    const updatedProduct = await updateProduct(id, { ...data, imageAssetId });
    return NextResponse.json(updatedProduct);
  } catch (error: any) {
    console.error("API ERROR:", error);
    return NextResponse.json(
      { error: "Failed to update product", details: error?.message || String(error) },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await deleteProduct(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("API ERROR:", error);
    return NextResponse.json(
      { error: "Failed to delete product" },
      { status: 500 }
    );
  }
}

import { notFound } from "next/navigation";
import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";
import ProductDetail from "@/app/ProductDetail";

export default async function Page({ params }) {
  const { id } = await params;

  try {
    await connectDB();

    const product = await Product.findById(id).lean();

    if (!product || !product.isActive) {
      notFound();
    }

    const formattedProduct = {
      ...product,
      id: String(product._id),
      _id: String(product._id),
      sellerId: product.sellerId
        ? String(product.sellerId)
        : null,
    };

    return <ProductDetail product={formattedProduct} />;
  } catch (error) {
    if (error?.message === "NEXT_NOT_FOUND") {
      throw error;
    }

    console.error("Product detail error:", error);
    notFound();
  }
}

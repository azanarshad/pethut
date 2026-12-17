
import { NextResponse } from "next/server";
import connectDB from "../../../../lib/mongodb";
import Product from "../../../../models/Product";
import { products } from "../../../Data/Products";

export async function POST(request) {
  try {
    const secret = process.env.SEED_SECRET;
    const providedSecret = request.headers.get("x-seed-secret");

    if (!secret || providedSecret !== secret) {
      return NextResponse.json(
        { message: "Unauthorized request." },
        { status: 401 }
      );
    }

    await connectDB();

    // Prevent accidental duplicate imports.
    const existingProducts = await Product.countDocuments();

    if (existingProducts > 0) {
      return NextResponse.json(
        {
          message: "Products already exist. Import stopped.",
          existingProducts,
        },
        { status: 409 }
      );
    }

    const formattedProducts = products.map((product) => ({
      name: product.name,
      brand: product.brand,

      price: Number(
        String(product.price).replace(/[£,]/g, "")
      ),

      oldPrice: product.oldPrice
        ? Number(String(product.oldPrice).replace(/[£,]/g, ""))
        : null,

      rating: Number(product.rating) || 0,
      category: product.category,
      pet: product.pet,
      rossicon: product.rossicon,
      badge: product.badge,
      description: product.description,

      images: product.images,
      sizes: product.sizes,
      flavours: product.flavours,
      defaultSize: product.defaultSize,
      defaultFlavour: product.defaultFlavour,

      stock: product.stock,
      delivery: product.delivery,
      details: product.details,
      hutPass: product.hutPass,
      buyOnce: product.buyOnce,
      offers: product.offers,

      sellerId: null,
      createdBy: "platform",
      isActive: true,
    }));

    const result = await Product.insertMany(formattedProducts);

    return NextResponse.json({
      message: "Products imported successfully!",
      totalProducts: result.length,
    });
  } catch (error) {
    console.error("Product import error:", error);

    return NextResponse.json(
      { message: "Products import failed." },
      { status: 500 }
    );
  }
}
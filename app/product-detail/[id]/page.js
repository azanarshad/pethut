
import { notFound } from "next/navigation";
import { products } from "../../Data/Products";
import ProductDetail from "@/app/ProductDetail";


export default async function Page({ params }) {
  const { id } = await params;

  const product = products.find(
    (item) => String(item.id) === String(id)
  );

  if (!product) {
    notFound();
  }

  return <ProductDetail product={product} />;
}

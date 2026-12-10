
"use client";

import Notification from "@/components/Notification";
import Navbar from "@/components/Navbar";
import Choose from "@/components/Choose";
import Multibanner from "@/components/Multibanner";
import Product from "@/components/Product";
import Line from "@/components/Line";
import ProductDetailTabs from "@/components/ProductDetailTabs";
import Review from "@/components/Review";
import Footer from "@/components/Footer";

export default function ProductDetail({ product }) {
  return (
    <div>
      <Notification />
      <Navbar />
      <Choose />

      <Multibanner
        title="Product Detail"
        subtitle={
          product
            ? `Home / ${product.category} / ${product.name}`
            : "Home / Product Detail"
        }
      />

      
        <>
          <Product product={product} />
          <Line />
          <ProductDetailTabs product={product} />
          <div className="mt-8">
            <Footer/>
          </div>
        </>
      

      

    </div>
  );
}

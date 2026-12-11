
import React from "react";
import { notFound } from "next/navigation";
import Brands from "@/app/Brands";
import { brandsData } from "../brandsData";

export default async function Page({ params }) {
  const { slug } = await params;

  const brand = brandsData.find((item) => item.slug === slug);

  if (!brand) {
    notFound();
  }

  return <Brands brand={brand} />;
}

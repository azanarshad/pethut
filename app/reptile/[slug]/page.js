import React from "react";
import Shop from "@/app/Shop";
import { resolveShopProps } from "@/app/shop/shopRouteHelpers";

export default async function DogDynamicSubPage({ params, searchParams }) {
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;
  const shopProps = resolveShopProps({
    slugSegments: ["reptile", ...(resolvedParams?.slug || [])],
    searchParams: resolvedSearchParams,
  });

  return <Shop {...shopProps} />;
}

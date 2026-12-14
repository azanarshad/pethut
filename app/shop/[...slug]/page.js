import React from "react";
import Shop from "@/app/Shop";
import { resolveShopProps } from "../shopRouteHelpers";

export default async function DynamicShopPage({ params, searchParams }) {
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;
  const shopProps = resolveShopProps({
    slugSegments: resolvedParams?.slug || [],
    searchParams: resolvedSearchParams,
  });

  return <Shop {...shopProps} />;
}

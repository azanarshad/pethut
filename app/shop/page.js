import React from "react";
import Shop from "@/app/Shop";
import { resolveShopProps } from "./shopRouteHelpers";

export default async function ShopPage({ searchParams }) {
  const resolvedSearchParams = await searchParams;
  const shopProps = resolveShopProps({ searchParams: resolvedSearchParams });

  return <Shop {...shopProps} />;
}

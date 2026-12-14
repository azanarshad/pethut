import React from "react";
import Shop from "./Shop";

export default function Bird() {
  return (
    <Shop
      variant="pet"
      title="Bird Supplies"
      breadcrumb="Home / Bird"
      initialPet="Bird"
    />
  );
}

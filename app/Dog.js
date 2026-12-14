import React from "react";
import Shop from "./Shop";

export default function Dog() {
  return (
    <Shop
      variant="pet"
      title="Dog Supplies"
      breadcrumb="Home / Dog"
      initialPet="Dog"
    />
  );
}

import React from "react";
import Shop from "./Shop";

export default function Cat() {
  return (
    <Shop
      variant="pet"
      title="Cat Supplies"
      breadcrumb="Home / Cat"
      initialPet="Cat"
    />
  );
}

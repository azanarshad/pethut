import React from "react";
import Shop from "./Shop";

export default function Smallpet() {
  return (
    <Shop
      variant="pet"
      title="Small Pet Supplies"
      breadcrumb="Home / Small Pet"
      initialPet="Small Pet"
    />
  );
}

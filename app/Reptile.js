import React from "react";
import Shop from "./Shop";


export default function Reptile() {
  return (
    <div>
      <Shop
        variant="reptile"
        title="Reptile Supplies"
        breadcrumb="Home / Reptile"
        initialPet="Reptile"
      />
    </div>
  );
}

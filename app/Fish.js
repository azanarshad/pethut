import React from "react";
import Shop from "./Shop";

export default function Fish() {
  return (
    <div>
      <Shop
        variant="pet"
        title="Fish Supplies"
        breadcrumb="Home / Fish"
        initialPet="Fish"
      />
    </div>
  );
}

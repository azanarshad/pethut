import React from "react";
import Group35 from "../assets/Group 35.png";
import Vector4 from "../assets/Vector (4).png";
import Vector5 from "../assets/Vector (5).png";
import Vector6 from "../assets/Vector (6).png";
import Vector from "../assets/Vector.png";
import Group36 from "../assets/Group 36.png";

export default function Hero() {
  return (
    <div className="w-full px-10 sm:px-10 md:px-12 lg:px-20 xl:px-24 mt-5 mb-5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-4 text-third">
        {/* First Item */}
        <div className="flex items-center gap-2">
          <img
            src={Vector.src}
            alt="Delivery"
            className="w-7 h-7 object-contain shrink-0"
          />
          <p className="text-xs leading-5">
            Free UK delivery over £35
            <br />
            Next day available on most orders.
          </p>
        </div>

        {/* Second Item */}
        <div className="flex items-center gap-2">
          <div className="relative w-8 h-8 shrink-0">
            <img
              src={Group36.src}
              alt=""
              className="absolute inset-0 w-full h-full object-contain  "
            />
            <img
              src={Group35.src}
              alt=""
              className="absolute inset-0 w-full h-full object-contain -translate-y-3"
            />
          </div>
          <p className="text-xs leading-5">
            Save up to 15% with HutPass
            <br />
            Our subscription service. Cancel anytime.
          </p>
        </div>

        {/* Third Item */}
        <div className="flex items-center gap-2">
          <img
            src={Vector4.src}
            alt="Vet approved"
            className="w-7 h-7 object-contain shrink-0"
          />
          <p className="text-xs leading-5">
            Vet-approved products
            <br />
            Filter by vet recommended on every category.
          </p>
        </div>

        {/* Fourth Item */}
        <div className="flex items-center gap-2">
          <div className="relative w-8 h-8 shrink-0">
            <img
              src={Vector6.src}
              alt="Box"
              className="absolute inset-0 w-full h-full object-contain z-10"
            />
            <img
              src={Vector5.src}
              alt="Item inside box"
              className="absolute inset-0 w-full h-full object-contain z-20 scale-[0.55]"
            />
          </div>
          <p className="text-xs leading-5">
            0-day easy returns
            <br />
            Not right for your pet? We'll sort it.
          </p>
        </div>
      </div>
    </div>
  );
}

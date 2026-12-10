import React from "react";
import PuppyCare from "../assets/PuppyCare.png";
import Group100 from "../assets/Group100.png";
import Pic1 from "../assets/Pic1.png";
import Pic2 from "../assets/Pic2.png";
import Pic3 from "../assets/Pic3.png";
import Vet from "../assets/Vet.png";
import Group110 from "../assets/Group110.png";
import DogTraining from "../assets/DogTraining.png";
import foodie from "../assets/foodie.png";
import Cathealth from "../assets/Cathealth.png";

export default function Pics() {
  return (
    <div className="w-full">
      {/* First Section */}
      <section className="w-full px-4 sm:px-6 md:px-12 lg:px-20 xl:px-24 my-6 md:my-8">
        {/* First Section Headings */}
        <div className="flex flex-col items-center gap-3 md:gap-4 mb-6 md:mb-8">
          <img
            src={Group110.src}
            alt=""
            className="w-auto max-w-full h-auto object-contain"
          />

          <img
            src={Vet.src}
            alt=""
            className="w-auto max-w-full h-auto object-contain"
          />
        </div>

        {/* First Section Images */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5">
          <div className="w-full overflow-hidden rounded-xl">
            <img
              src={PuppyCare.src}
              alt="Puppy Care"
              className="w-full h-auto object-contain"
            />
          </div>

          <div className="w-full overflow-hidden rounded-xl">
            <img
              src={Cathealth.src}
              alt="Cat Health"
              className="w-full h-auto object-contain"
            />
          </div>

          <div className="w-full overflow-hidden rounded-xl">
            <img
              src={foodie.src}
              alt="Pet Food"
              className="w-full h-auto object-contain"
            />
          </div>

          <div className="w-full overflow-hidden rounded-xl">
            <img
              src={DogTraining.src}
              alt="Dog Training"
              className="w-full h-auto object-contain"
            />
          </div>
        </div>
      </section>

      {/* Second Separate Section */}
      <section className="w-full px-4 sm:px-6 md:px-12 lg:px-20 xl:px-24 my-8 md:my-10">
        {/* Second Section Heading */}
        <div className="flex justify-center mb-6 md:mb-8">
          <img
            src={Group100.src}
            alt=""
            className="w-auto max-w-full h-auto object-contain"
          />
        </div>

        {/* Second Section Images */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 justify-items-center">
          <div className="w-full flex justify-center overflow-hidden rounded-xl">
            <img
              src={Pic1.src}
              alt=""
              className="w-full h-auto object-contain"
            />
          </div>

          <div className="w-full flex justify-center overflow-hidden rounded-xl">
            <img
              src={Pic2.src}
              alt=""
              className="w-full h-auto object-contain"
            />
          </div>

          <div className="w-full flex justify-center overflow-hidden rounded-xl">
            <img
              src={Pic3.src}
              alt=""
              className="w-full h-auto object-contain"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

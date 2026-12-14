import Link from "next/link";
import Untitled20 from "../assets/Untitled-20 1.png";
import BoldButton from "./BoldButton";
import TransparentButton from "./TransparentButton";
import Group2085667989 from "../assets/Group 2085667989 (1).png";

const Banner = () => {
  return (
    <div>
      <section className="w-full px-10 sm:px-10 md:px-12 lg:px-20 xl:px-24 py-4 sm:py-5 lg:py-6">
        <div className="relative w-full max-w-7xl mx-auto overflow-hidden rounded-2xl sm:rounded-3xl">
          {/* Background Image - Desktop */}
          <img
            src={Untitled20.src}
            alt="Banner"
            className="absolute inset-0 w-full h-full object-cover hidden md:block"
          />

          {/* Mobile Background */}
          <div className="absolute inset-0 bg-[#FFF8EF] md:hidden" />

          {/* Banner Content */}
          <div className="relative z-10 flex flex-col items-start text-left px-5 py-8 sm:px-8 sm:py-10 md:px-10 md:py-12 lg:px-16 lg:py-14 xl:px-20">
            {/* Mobile Pets Image - Above Text */}
            <div className="flex justify-center w-full mb-5 md:hidden">
              <img
                src={Group2085667989.src}
                alt="Pets"
                className="w-[180px] sm:w-[230px] h-auto object-contain"
              />
            </div>

            {/* Text */}
            <div className="w-full max-w-xl">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-fourth leading-tight">
                Everything your pet needs. All under{" "}
                <span className="text-primary">one roof.</span>
              </h1>

              <p className="text-sm sm:text-base md:text-lg text-third mt-3 sm:mt-4 leading-relaxed">
                Food, treats, toys, and health essentials from the UK&apos;s best
                pet brands. Delivered to your door, as often as you need them.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap justify-start items-center gap-2 sm:gap-3 md:gap-4 mt-5 sm:mt-6">
              <Link href="/shop">
                <BoldButton text="Shop by pet" />
              </Link>
              <Link href="/hutpass">
                <TransparentButton text="How HutPass Works" />
              </Link>
            </div>

            {/* Desktop Pets Image - Bottom Center */}
            <div className="hidden md:flex justify-center items-center w-full mt-6 md:mt-8 lg:mt-10">
              <img
                src={Group2085667989.src}
                alt="Pets"
                className="w-[280px] lg:w-[340px] max-w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Banner;

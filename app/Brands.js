
import Choose from "@/components/Choose";
import Multibanner from "@/components/Multibanner";
import Navbar from "@/components/Navbar";
import Notification from "@/components/Notification";
import BrandBanner from "@/components/BrandBanner";
import AllProducts from "@/components/AllProducts";
import BrandText from "@/components/BrandText";
import Questions from "@/components/Questions";
import Footer from "@/components/Footer";

export default function Brands({ brand }) {
  return (
    <div>
      <Notification />
      <Navbar />
      <Choose />

      <Multibanner
        title={brand.name}
        breadcrumb={`Shop by Brand / ${brand.name}`}
        titleImage={brand.banner}
        subtitle={brand.tagline}
      />

      <BrandBanner brand={brand}  />

      <AllProducts brand={brand.name} />

      <BrandText brand={brand} />

      <Questions questions={brand.questions} />

      <div className="mt-8">
        <Footer />
      </div>
    </div>
  );
}

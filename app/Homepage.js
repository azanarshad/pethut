import Navbar from "@/components/Navbar";
import Notification from "@/components/Notification";
import Choose from "@/components/Choose";
import Banner from "@/components/Banner";
import Hero from "@/components/Hero";
import ScrolHorizontal from "@/components/ScrolHorizontal";
import Line from "@/components/Line";
import Category from '@/components/Category'
import BestSeller from "@/components/BestSeller";
import Brands from "@/components/Brands";
import YellowCart from "@/components/YellowCart";
import Newinhut from "@/components/Newinhut";
import Pause from "@/components/Pause";
import Pics from "@/components/Pics";
import Footer from "@/components/Footer";



export default function HomePage() {
  return (
    <main>
      <Notification />
      <Navbar />
      <Choose />
      <Banner />
      <Hero />
      <Line />
      <ScrolHorizontal />
      <Category/>
      <BestSeller/>
      <Brands/>
      <Newinhut/>
      <Pause/>
      <Pics/>
      <Footer/>
    </main>
  );
}
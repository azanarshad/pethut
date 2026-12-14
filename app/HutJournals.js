import React from "react";
import Notification from "@/components/Notification";
import Navbar from "@/components/Navbar";
import Choose from "@/components/Choose";
import Multibanner from "@/components/Multibanner";
import ArticleCard from "@/components/ArticleCard";
import Footer from "@/components/Footer";
import manwithdog from "@/assets/ManwithDog.png";
import CatH from "@/assets/CatH.png";
import Dfood from "@/assets/Dfood.png";
import Training from "@/assets/Training.png";
import girl from "@/assets/girl.png";
import kapil from "@/assets/kapil.png";

const JOURNAL_ARTICLES = [
  {
    id: "puppy-care",
    image: manwithdog,
    badge: "Puppy care",
    title: "How to teach a dog to stay: A step by step guide",
    description:
      "Teach your dog to stay with simple steps, training tips, and reward-based techniques for better focus.",
  },
  {
    id: "cat-health",
    image: CatH,
    badge: "Cat health",
    title: "How to tell if your cat is overweight (and what to do)",
    description:
      "Nine in ten UK owners don't realise their cat is carrying extra weight. Here's the 30-second check.",
  },
  {
    id: "food",
    image: Dfood,
    badge: "Food",
    title: "Wet food vs dry food: what the science actually says",
    description:
      "We asked three UK vets. The answer is more nuanced than the packaging suggests.",
  },
  {
    id: "dog-training",
    image: Training,
    badge: "Dog training",
    title: "Why your puppy ignores you (and how to fix it fast)",
    description:
      "Most puppies aren't being disobedient, they're just confused. How to make your cues actually stick.",
  },
  {
    id: "first-time",
    image: girl,
    badge: "New Pet Parent",
    title: "10 essential tips for first-time pet owners",
    description:
      "Everything you need to know before bringing a furry friend home for the first time.",
  },
  {
    id: "apartment-dogs",
    image: kapil,
    badge: "Lifestyle",
    title: "Best dog breeds for apartment living",
    description:
      "Small-space dog breeds perfect for comfortable apartment living and daily routines.",
  },
];

export default function HutJournals() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Notification />
      <Navbar />
      <Choose />

      <div className="w-full px-4 sm:px-6 md:px-12 lg:px-20 xl:px-24">
        <Multibanner
          title="The Hut Journal"
          subtitle="Home / The Hut Journal — Vet-checked guides, nutrition tips, and pet care advice."
        />
      </div>

      <section className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-20 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {JOURNAL_ARTICLES.map((article) => (
            <ArticleCard
              key={article.id}
              image={article.image}
              badge={article.badge}
              title={article.title}
              description={article.description}
              actionText="Explore related products →"
              actionHref="/shop"
            />
          ))}
        </div>
      </section>

      <div className="mt-8">
        <Footer />
      </div>
    </div>
  );
}

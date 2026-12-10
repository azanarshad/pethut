import React from "react";
import Group100 from "../assets/Group100.png";
import Vet from "../assets/Vet.png";
import Group110 from "../assets/Group110.png";
import Gift from "../assets/Gift.png";
import Shield from "../assets/Shield.png";
import Truck from "../assets/Truck.png";
import CatH from "../assets/CatH.png";
import Dfood from "../assets/Dfood.png";
import Training from "../assets/Training.png";
import manwithdog from '../assets/ManwithDog.png'
import ArticleCard from "./ArticleCard";
import FeatureBadgeCard from "./FeatureBadgeCard";

const JOURNAL_CARDS = [
  {
    id: "puppy-care",
    image: manwithdog,
    badge: "Puppy care",
    title: "How to teach a dog to stay: A step by step guide",
    description:
      "Teach your dog to stay with simple steps, training tips, and reward-based techniques for better focus.",
    actionText: "Read more",
  },
  {
    id: "cat-health",
    image: CatH,
    badge: "Cat health",
    title: "How to tell if your cat is overweight (and what to do)",
    description:
      "Nine in ten UK owners don't realise their cat is carrying extra weight. Here's the 30-second check.",
    actionText: "Read more",
  },
  {
    id: "food",
    image: Dfood,
    badge: "Food",
    title: "Wet food vs dry food: what the science actually says",
    description:
      "We asked three UK vets. The answer is more nuanced than the packaging suggests.",
    actionText: "Read more",
  },
  {
    id: "dog-training",
    image: Training,
    badge: "Dog training",
    title: "Why your puppy ignores you (and how to fix it fast)",
    description:
      "Most puppies aren't being disobedient, they're just confused. How to make your cues actually stick.",
    actionText: "Read more",
  },
];

const FEATURE_BADGES = [
  {
    id: "curated",
    icon: Shield,
    description:
      "Curated, not endless. We don't list everything, only what's worth it. Every brand on PetHut is reviewed before going live, so you're never sorting through knock-offs or fakes.",
  },
  {
    id: "delivery",
    icon: Truck,
    description:
      "Built for UK pet parents. UK brands, UK delivery, UK support. Our customer care team is based in the UK and answers real questions from real pet parents, not scripts. Most orders arrive next-day.",
  },
  {
    id: "rewards",
    icon: Gift,
    description:
      "Rewards that actually add up. Every order earns PetHut credit you can spend on future purchases, plus member savings up to 25% on your pet's regulars. Your pet's birthday? Free treat on us.",
  },
];

export default function Pics() {
  return (
    <div className="w-full">
      {/* First Section */}
      <section className="w-full px-4 sm:px-6 md:px-12 lg:px-20 xl:px-24 my-6 md:my-8">
        {/* First Section Headings */}
        <div className="flex flex-col items-center gap-3 md:gap-4 mb-6 md:mb-8">
          <img
            src={Group110.src ?? Group110}
            alt="From The Hut Journal"
            className="w-auto max-w-full h-auto object-contain"
          />

          <img
            src={Vet.src ?? Vet}
            alt="Vet checked advice"
            className="w-auto max-w-full h-auto object-contain"
          />
        </div>

        {/* First Section 4 Article Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {JOURNAL_CARDS.map((card) => (
            <ArticleCard
              key={card.id}
              image={card.image}
              badge={card.badge}
              title={card.title}
              description={card.description}
              actionText={card.actionText}
            />
          ))}
        </div>
      </section>

      {/* Second Separate Section */}
      <section className="w-full px-4 sm:px-6 md:px-12 lg:px-20 xl:px-24 my-8 md:my-10">
        {/* Second Section Heading */}
        <div className="flex justify-center mb-6 md:mb-8">
          <img
            src={Group100.src ?? Group100}
            alt="A better home for your pet's essentials"
            className="w-auto max-w-full h-auto object-contain"
          />
        </div>

        {/* Second Section 3 Feature Badge Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 items-start">
          {FEATURE_BADGES.map((item, index) => (
            <div
              key={item.id}
              className={`py-3 md:py-2 ${
                index < FEATURE_BADGES.length - 1
                  ? "md:border-r md:border-gray-200"
                  : ""
              }`}
            >
              <FeatureBadgeCard
                icon={item.icon}
                description={item.description}
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
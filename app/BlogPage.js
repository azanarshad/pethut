"use client";

import React from "react";
import { useRouter } from "next/navigation";
import Notification from "@/components/Notification";
import Navbar from "@/components/Navbar";
import Choose from "@/components/Choose";
import Multibanner from "@/components/Multibanner";
import ArticleCard from "@/components/ArticleCard";
import Footer from "@/components/Footer";
import Heading from "@/components/Heading";

import bcow from "../assets/bcow.png";
import bwildlife from "../assets/bwildlife.png";
import breptile from "../assets/breptile.png";
import bfish from "../assets/bfish.png";
import bbird from "../assets/bbird.png";
import bhamster from "../assets/bhamster.png";
import bhorse from "../assets/bhorse.png";
import bkitten from "../assets/bkitteen.png";
import bpuppy from "../assets/bpuppy.png";

import bfarminganimalheading from "../assets/bfarmanimalheading.png";
import bwildlifeheading from "../assets/bwildlifeheading.png";
import breptileheading from "../assets/breptileheading.png";
import bfishheading from "../assets/bfishheading.png";
import bbirdheading from "../assets/bbirdheading.png";
import bsmallpetheading from "../assets/bsmallpetheading.png";
import bhorseheading from "../assets/bhorseheading.png";
import bcatheading from "../assets/bcatheading.png";
import bdogheading from "../assets/bdogheading.png";

import leftarrow from "../assets/left.png";
import rightarrow from "../assets/right.png";
import btext from "../assets/btext.png";
import CatH from "../assets/CatH.png";
import Dfood from "../assets/Dfood.png";
import Training from "../assets/Training.png";
import manwithdog from "../assets/ManwithDog.png";

const PET_STRIP_ITEMS = [
  { id: "dog", label: "Dog", image: bpuppy },
  { id: "cat", label: "Cat", image: bkitten },
  { id: "small-pet", label: "Small Pet", image: bhamster },
  { id: "bird", label: "Bird", image: bbird },
  { id: "fish", label: "Fish", image: bfish },
  { id: "reptile", label: "Reptile", image: breptile },
  { id: "horse", label: "Horse", image: bhorse },
  { id: "wildlife", label: "Wildlife", image: bwildlife },
  { id: "farm-animals", label: "Farm Animals", image: bcow },
];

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

const CATEGORY_SECTIONS = [
  {
    id: "dog",
    slug: "dog",
    headingImage: bdogheading,
    spotlightRight: false,
    featured: {
      title: "Essential daily routines for happy, healthy dogs",
      description:
        "From morning walks and balanced meals to mental enrichment, discover simple habits that keep your dog active and content.",
      image: manwithdog,
    },
    sideArticles: [
      {
        title: "Positive reinforcement tips for new puppies",
        description:
          "Short daily training sessions and consistent cues help young dogs build confidence quickly.",
        image: Training,
      },
      {
        title: "Choosing nutritious meals and healthy treats",
        description:
          "Learn how to read ingredient labels and portion sizes for different dog breeds and activity levels.",
        image: Dfood,
      },
      {
        title: "Keeping energetic dogs engaged indoors",
        description:
          "Easy puzzle games and indoor activities for rainy days when outdoor walks are shorter.",
        image: bpuppy,
      },
    ],
  },
  {
    id: "cat",
    slug: "cat",
    headingImage: bcatheading,
    spotlightRight: true,
    featured: {
      title: "Creating a calm, enriching home for indoor cats",
      description:
        "Scratching posts, cozy resting spots, and interactive play help indoor cats stay fit and stress-free.",
      image: CatH,
    },
    sideArticles: [
      {
        title: "Spot early signs of weight gain in cats",
        description:
          "Simple body-condition checks and measured feeding keep your cat healthy at every life stage.",
        image: bkitten,
      },
      {
        title: "Hydration habits cats actually enjoy",
        description:
          "Fresh water placement and wet food balance support healthy digestion and daily comfort.",
        image: CatH,
      },
      {
        title: "Grooming basics for short and long coats",
        description:
          "Gentle brushing reduces shedding around the house and strengthens your bond with your cat.",
        image: bkitten,
      },
    ],
  },
  {
    id: "horse",
    slug: "horse",
    headingImage: bhorseheading,
    spotlightRight: false,
    featured: {
      title: "Seasonal care guide for horses and ponies",
      description:
        "Practical tips on pasture checks, hydration, and balanced nutrition across changing weather.",
      image: bhorse,
    },
    sideArticles: [
      {
        title: "Checking hoof health after wet ground",
        description:
          "Daily hoof cleaning and inspection help catch minor issues before they turn into discomfort.",
        image: bhorse,
      },
      {
        title: "Planning forage and supplement routines",
        description:
          "Tailor feeding schedules to workload, age, and turnout conditions with reliable guidance.",
        image: bhorse,
      },
      {
        title: "Calm handling during routine grooming",
        description:
          "Steady groundwork and familiar routines keep horses relaxed during tacking and care.",
        image: bhorse,
      },
    ],
  },
  {
    id: "small-pet",
    slug: "small-pet",
    headingImage: bsmallpetheading,
    spotlightRight: true,
    featured: {
      title: "Setting up a safe, cozy habitat for small pets",
      description:
        "Clean bedding, quiet placement, and enrichment items help hamsters, rabbits, and guinea pigs thrive.",
      image: bhamster,
    },
    sideArticles: [
      {
        title: "Daily exercise and safe playpen time",
        description:
          "Supervised floor time gives small pets healthy movement and mental stimulation.",
        image: bhamster,
      },
      {
        title: "Fresh hay, veggies, and clean water tips",
        description:
          "Keep daily portions fresh and remove uneaten food regularly to maintain a clean enclosure.",
        image: bhamster,
      },
      {
        title: "Gentle handling for shy small animals",
        description:
          "Let your pet approach at its own pace with calm movements and quiet voices.",
        image: bhamster,
      },
    ],
  },
  {
    id: "bird",
    slug: "bird",
    headingImage: bbirdheading,
    spotlightRight: false,
    featured: {
      title: "Enrichment and perch setup for pet birds",
      description:
        "Varied perch textures, natural foraging toys, and safe cage placement support healthy bird behaviour.",
      image: bbird,
    },
    sideArticles: [
      {
        title: "Balanced seed, pellet, and fresh treat mixes",
        description:
          "Offer variety responsibly while keeping core nutrition consistent every day.",
        image: bbird,
      },
      {
        title: "Draft-free placement and sleep schedules",
        description:
          "Consistent light and rest hours help birds stay alert during the day and calm at night.",
        image: bbird,
      },
      {
        title: "Building trust through calm interaction",
        description:
          "Patient talk and gentle rewards help birds feel secure around family members.",
        image: bbird,
      },
    ],
  },
  {
    id: "fish",
    slug: "fish",
    headingImage: bfishheading,
    spotlightRight: true,
    featured: {
      title: "Tank maintenance basics for healthy aquarium fish",
      description:
        "Regular water care, filtration checks, and steady temperatures keep your aquarium clear and balanced.",
      image: bfish,
    },
    sideArticles: [
      {
        title: "How much to feed aquarium fish without overfeeding",
        description:
          "Small pinches fed slowly help prevent leftover waste and keep water quality steady.",
        image: bfish,
      },
      {
        title: "Choosing tank mates and hiding spots",
        description:
          "Plants and decor give fish natural shelter and reduce stress in community tanks.",
        image: bfish,
      },
      {
        title: "Weekly filter and glass care checklist",
        description:
          "Simple maintenance steps keep equipment running smoothly week after week.",
        image: bfish,
      },
    ],
  },
  {
    id: "reptile",
    slug: "reptile",
    headingImage: breptileheading,
    spotlightRight: false,
    featured: {
      title: "Temperature and humidity zones for reptiles",
      description:
        "Accurate gradients, reliable heating, and proper enclosures are essential for reptile wellbeing.",
      image: breptile,
    },
    sideArticles: [
      {
        title: "Monitoring basking spots and cool ends",
        description:
          "Use reliable thermometers so reptiles can self-regulate their body temperature naturally.",
        image: breptile,
      },
      {
        title: "Substrate and hideout tips for comfort",
        description:
          "Secure hides and clean flooring help reptiles feel protected in their enclosure.",
        image: breptile,
      },
      {
        title: "Safe handling habits for reptile keepers",
        description:
          "Support the body fully and keep sessions calm and brief as your reptile settles in.",
        image: breptile,
      },
    ],
  },
  {
    id: "wildlife",
    slug: "wildlife",
    headingImage: bwildlifeheading,
    spotlightRight: true,
    featured: {
      title: "Supporting local garden wildlife safely",
      description:
        "Fresh water dishes, shelter corners, and thoughtful feeding help local wildlife through every season.",
      image: bwildlife,
    },
    sideArticles: [
      {
        title: "Safe feeding practices for garden visitors",
        description:
          "Keep feeders clean and avoid unsuitable foods that can upset local wildlife.",
        image: bwildlife,
      },
      {
        title: "Creating quiet shelter spots in your yard",
        description:
          "Dense shrubs, log piles, and undisturbed corners offer natural refuge.",
        image: bwildlife,
      },
      {
        title: "Coexisting safely with pets and wildlife",
        description:
          "Supervise pets outdoors and keep garden spaces welcoming yet safe for everyone.",
        image: bwildlife,
      },
    ],
  },
  {
    id: "farm-animals",
    slug: "farm-animals",
    headingImage: bfarminganimalheading,
    spotlightRight: false,
    featured: {
      title: "Everyday care and shelter tips for farm animals",
      description:
        "Clean bedding, fresh water access, and routine checks keep cattle and livestock comfortable.",
      image: bcow,
    },
    sideArticles: [
      {
        title: "Pasture rotation and clean water troughs",
        description:
          "Regularly checking water points and grazing areas supports steady herd health.",
        image: bcow,
      },
      {
        title: "Dry bedding and ventilation in barns",
        description:
          "Good airflow without cold drafts helps keep shelters dry and comfortable.",
        image: bcow,
      },
      {
        title: "Routine wellness checks made simple",
        description:
          "Consistent observation helps spot changes in appetite, posture, or movement early.",
        image: bcow,
      },
    ],
  },
];

function getImgSrc(img) {
  if (!img) return "";
  return typeof img === "string" ? img : img.src || "";
}

export default function BlogPage() {
  const router = useRouter();

  const handleSeeAll = (slug) => {
    router.push(`/blog-detail-page/${slug}`);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-white flex flex-col">
      <Notification />
      <Navbar />
      <Choose />

      <div className="w-full max-w-full px-4 sm:px-6 md:px-12 lg:px-20 xl:px-24">
        <Multibanner title="All About Pets" subtitle="Home / Blog Page" />
      </div>

      {/* Pet Quick Strip */}
      <section className="w-full max-w-full px-4 sm:px-6 md:px-12 lg:px-20 xl:px-24 mt-4 mb-2">
        <div className="flex items-center justify-between gap-3 sm:gap-5 overflow-x-auto pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {PET_STRIP_ITEMS.map((pet) => {
            const src = getImgSrc(pet.image);
            return (
              <button
                key={pet.id}
                type="button"
                onClick={() => scrollToSection(pet.id)}
                className="group flex shrink-0 flex-col items-center gap-1.5 cursor-pointer"
              >
                <div className="h-12 w-12 sm:h-14 sm:w-14 overflow-hidden rounded-xl border border-gray-100 bg-fifth shadow-2xs transition group-hover:border-primary group-hover:scale-105">
                  {src ? (
                    <img
                      src={src}
                      alt={pet.label}
                      className="h-full w-full object-cover"
                    />
                  ) : null}
                </div>
                <span className="text-[11px] font-medium text-third group-hover:text-primary transition whitespace-nowrap">
                  {pet.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* First Section (Unchanged Structure) */}
      <section className="w-full max-w-full px-4 sm:px-6 md:px-12 lg:px-20 xl:px-24 my-6 md:my-8">
        {/* First Section Headings */}
        <div className="">
          <Heading
            headingImage={btext}
            leftImage={rightarrow}
            rightImage={leftarrow}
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

      {/* Category Sections with Heading + "See All" Button */}
      <div className="w-full max-w-full px-4 sm:px-6 md:px-12 lg:px-20 xl:px-24 space-y-10 md:space-y-12 my-4">
        {CATEGORY_SECTIONS.map((section) => {
          const featuredSrc = getImgSrc(section.featured.image);

          const spotlightCard = (
            <div className="flex flex-col justify-between rounded-2xl bg-fifth p-4 sm:p-5 h-full">
              <div>
                <div className="w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden rounded-xl bg-white/70">
                  {featuredSrc ? (
                    <img
                      src={featuredSrc}
                      alt={section.featured.title}
                      className="h-full w-full object-cover"
                    />
                  ) : null}
                </div>

                <h3 className="mt-4 text-sm sm:text-base font-bold text-black leading-snug">
                  {section.featured.title}
                </h3>

                <p className="mt-1.5 text-xs text-third leading-relaxed">
                  {section.featured.description}
                </p>
              </div>
            </div>
          );

          const sideArticlesList = (
            <div className="flex flex-col justify-between gap-4 h-full">
              {section.sideArticles.map((article, idx) => {
                const thumbSrc = getImgSrc(article.image);
                return (
                  <div
                    key={`${section.id}-side-${idx}`}
                    className="flex items-start gap-3 sm:gap-3.5 rounded-xl p-2 hover:bg-fifth/40 transition"
                  >
                    <div className="h-16 w-20 sm:h-[72px] sm:w-24 shrink-0 overflow-hidden rounded-xl bg-fifth">
                      {thumbSrc ? (
                        <img
                          src={thumbSrc}
                          alt={article.title}
                          className="h-full w-full object-cover"
                        />
                      ) : null}
                    </div>

                    <div className="min-w-0 flex-1">
                      <h4 className="text-xs sm:text-[13px] font-bold text-black leading-snug line-clamp-2">
                        {article.title}
                      </h4>
                      <p className="mt-1 text-[11px] text-third leading-relaxed line-clamp-2">
                        {article.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          );

          return (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-24"
            >
              <Heading
                headingImage={section.headingImage}
                buttonText="See All"
                onButtonClick={() => handleSeeAll(section.slug)}
              />

              <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
                {section.spotlightRight ? (
                  <>
                    <div className="lg:col-span-6 order-2 lg:order-1">
                      {sideArticlesList}
                    </div>
                    <div className="lg:col-span-6 order-1 lg:order-2">
                      {spotlightCard}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="lg:col-span-6">{spotlightCard}</div>
                    <div className="lg:col-span-6">{sideArticlesList}</div>
                  </>
                )}
              </div>
            </section>
          );
        })}
      </div>

      <div className="mt-8">
        <Footer />
      </div>
    </div>
  );
}

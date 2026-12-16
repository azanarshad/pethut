"use client";

import React, { useMemo, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Notification from "@/components/Notification";
import Navbar from "@/components/Navbar";
import Choose from "@/components/Choose";
import Multibanner from "@/components/Multibanner";
import ArticleCard from "@/components/ArticleCard";
import Footer from "@/components/Footer";

import bcow from "../assets/bcow.png";
import bwildlife from "../assets/bwildlife.png";
import breptile from "../assets/breptile.png";
import bfish from "../assets/bfish.png";
import bbird from "../assets/bbird.png";
import bhamster from "../assets/bhamster.png";
import bhorse from "../assets/bhorse.png";
import bkitten from "../assets/bkitteen.png";
import bpuppy from "../assets/bpuppy.png";
import CatH from "../assets/CatH.png";
import Dfood from "../assets/Dfood.png";
import Training from "../assets/Training.png";
import manwithdog from "../assets/ManwithDog.png";
import youtubeIcon from "../assets/Group 2085670416.png";
import leftarrow from "../assets/leftarrow.png";
import rightarrow from "../assets/rightarrow.png";
import LogoPaw from "../assets/LogoPaw.png";

const RELATED_BLOG_CARDS = [
  {
    id: "puppy-care",
    slug: "dog",
    image: manwithdog,
    badge: "Puppy care",
    title: "How to teach a dog to stay: A step by step guide",
    description:
      "Teach your dog to stay with simple steps, training tips, and reward-based techniques for better focus.",
    actionText: "Read more",
  },
  {
    id: "cat-health",
    slug: "cat",
    image: CatH,
    badge: "Cat health",
    title: "How to tell if your cat is overweight (and what to do)",
    description:
      "Nine in ten UK owners don't realise their cat is carrying extra weight. Here's the 30-second check.",
    actionText: "Read more",
  },
  {
    id: "food",
    slug: "dog",
    image: Dfood,
    badge: "Food",
    title: "Wet food vs dry food: what the science actually says",
    description:
      "We asked three UK vets. The answer is more nuanced than the packaging suggests.",
    actionText: "Read more",
  },
  {
    id: "dog-training",
    slug: "dog",
    image: Training,
    badge: "Dog training",
    title: "Why your puppy ignores you (and how to fix it fast)",
    description:
      "Most puppies aren't being disobedient, they're just confused. How to make your cues actually stick.",
    actionText: "Read more",
  },
];

const BLOG_ARTICLES_BY_SLUG = {
  dog: {
    title: "How to teach a dog to stay: A step by step guide",
    tags: ["Dogs", "Step-by-step guide", "Training", "Dog Guide"],
    videoImage: manwithdog,
    videoAlt: "Trainer working with a dog on stay command",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    author: "By Wendy Rose Gould",
    date: "May 20, 2026",
    introParagraphs: [
      "Learning how to teach a dog to stay is one of those basic dog-training skills that comes in handy for both you and Fido. Do your best, it helps you maintain control in all kinds of scenarios. You can use it while playing a game of hide-and-seek, or if you drop a glass in your kitchen and want to protect your pup's paws while you grab the vacuum.",
      "The stay command also helps curb your dog's impulsive behaviors, which is especially important for puppies. As adorable as they are, puppies aren't born with the best manners and sometimes their impulses outweigh their sense of safety or concern for those around them.",
      "We spoke with certified dog trainers to compile steps to teach a dog to stay so you can feel most confident.",
    ],
    suppliesTitle: "Supplies for Teaching a Dog to Stay",
    supplies: [
      "A quiet space",
      "Training treats for dogs, like Zuke's Mini Naturals Chicken Recipe Treats",
      "15–30 minutes per day",
      "Patience",
      "Enthusiasm",
    ],
    guideTitle: "How to Teach a Dog to Stay",
    guideIntro:
      "Whether you're eager to learn how to teach a puppy to stay or training an adult dog, the following step-by-step guide works like a charm.",
    steps: [
      {
        id: "start-quiet-space",
        heading: "1. Start in a Quiet Space",
        image: bpuppy,
        caption:
          "It's important to choose a safe and quiet space when teaching your dog the stay command, especially when starting out. Any sort of distraction—including sounds, movements and scents—can derail your progress.",
      },
      {
        id: "have-dog-sit",
        heading: "2. Have Your Dog Sit",
        image: Training,
        caption:
          "Ask your dog to 'Sit.' If your pup hasn't already learned the sit command, our experts recommend postponing the stay command and teaching sit first. If your dog isn't sitting, it is almost impossible to get them to stay.",
      },
      {
        id: "reward-after-seconds",
        heading: "3. Reward Your Dog After They Sit a Few Seconds",
        image: Dfood,
        caption:
          "Once your dog sits, don't give them a treat right away. Wait a few seconds first. Then you can reward your dog with training treats, an enthusiastic response, or scratches, rubs and pets—whatever makes your dog's tail happiest.",
      },
      {
        id: "repeat-increase-delay",
        heading: "4. Repeat, But Increase the Delay",
        image: manwithdog,
        caption:
          "Ask your dog to sit again, but this time wait a few more seconds before giving them a reward. Do this several more times, each time increasing the delay between the command and their reward by three to five seconds. Keep gradually increasing the length of time until you hit at least 20 seconds.",
      },
      {
        id: "introduce-stay-command",
        heading: "5. Introduce the Stay Command",
        image: bpuppy,
        caption:
          "Repeat the above steps until your dog can hold it sit for at least 15 seconds. At this time, you can begin using the dog stay command. Simply say 'Sit' and wait for them to sit, then say 'Stay.' Make sure to use a clear and confident voice, and always give your dog a treat to reward their obedience!",
        proTip:
          "Learning to stay isn't easy, especially if your dog is easily distracted. Keep with it and remain patient. Our experts recommend spending about 15 to 20 minutes every day practicing this cue until your dog reliably follows the stay command.",
      },
      {
        id: "introduce-release-command",
        heading: "6. Introduce the Release Command",
        image: Training,
        caption:
          "Now it's time to introduce the release command. Start by telling your dog to sit, then after 15 seconds have elapsed, give your release command and toss some training treats on your pet's mat so they'll know to leave. A release command might be a hand signal—such as lifting your hand up—or the words 'OK' or 'Free.'",
      },
      {
        id: "make-it-challenging",
        heading: "7. Make It More Challenging",
        image: manwithdog,
        caption:
          "Once you've seen how to teach a dog to stay, you can up the ante. For example, you can add distance between you when giving the command or having them hold the dog stay command for longer. Also, once your dog has a firm grasp of this cue, you can begin using it in everyday scenarios, like on walks.",
      },
    ],
    avoidTitle: "Things to Avoid",
    avoidIntro:
      "Learning how to teach a dog to stay requires lots of patience from all parties involved. Start with small bursts, reward your dog handsomely and remain positive. Here's what not to do:",
    avoidItems: [
      {
        bold: "Don't get frustrated:",
        text: "If you find yourself losing patience, stop tests and try again tomorrow. Don't try to rush the process.",
      },
      {
        bold: "Don't make them stay for long periods:",
        text: "The stay command is meant for relatively short periods of time to keep your dog out of harm's way, to foster meaningful trust between you and your pup. Never use the stay command for extended periods of time. For example, you wouldn't want to give the dog stay command when you are leaving the house to run errands for a few hours, or if you're getting ready to take a long shower or bath.",
      },
      {
        bold: "Avoid unsafe situations:",
        text: "Only have your dog stay in safe situations, for example, they shouldn't be left alone at a dog park or near a busy street.",
      },
    ],
    faqTitle: "How to Teach a Dog to Stay FAQs",
    faqs: [
      {
        q: "Can I teach my dog to stay without treats?",
        a: "You can definitely teach a dog to stay without using treats! If there is something else your dog finds highly motivating that is practical to use as rewards—such as a favourite toy or scratch, then many dogs are highly food motivated. For that reason, your training efforts may go much further with a tasty treat in hand.\n\nIf you're concerned about giving your pup too many calories, you could try a low-calorie alternative like an air-dried or freeze-dried treat option. Another option is to use their kibble, which you were going to feed them anyway.",
      },
      {
        q: "Can I teach a senior dog to stay?",
        a: "Yes, you can teach a senior dog to stay. While learning how to teach a puppy to stay might seem easier, that's not always the case. Puppies are easily distracted, which can make teaching them a new trick more challenging!\n\nWhen teaching a senior dog to stay, you'll want to keep a few things in mind. For example, if your dog has any hearing or vision issues that accommodate the senses during training. Our experts recommend using a light touch on your dog's shoulder or a release word to help dogs with sight or hearing issues. Alternatively, you can use a flash of light as a release cue.\n\nWhile training your senior dog, it might also be beneficial to have them use a comfortable bed for their 'stay' position. This can keep them happy and more focused if they've got arthritis or other joint issues.",
      },
      {
        q: "Can I use another command word instead of stay?",
        a: "You can use any word you want for the stay cue as long as your dog doesn't know what the word means before you start training. However, our experts recommend using a short word or phrase, and being consistent when using it to avoid confusion. The same goes for your release word.",
      },
    ],
    bottomLineTitle: "The Bottom Line",
    bottomLineParagraphs: [
      "Finding the right motivator is a key part of how to teach a dog to stay. Without the proper incentive, your puppy will choose to stay by your side as opposed to staying put. Also, remember that avoiding any of these basic commands takes patience. Keep at it, stay calm, all that effort will pay off!",
      "Expert input provided by Kim Turner, a certified professional dog trainer (CPDT-KA) and founder of Instinctive Hound Dog Training in Farming, Connecticut, as well as Paula Nowak, owner, head trainer and behavior consultant for Canine Country Academy in Georgia.",
    ],
    authorBioName: "Wendy Rose Gould",
    authorBioImage: manwithdog,
    authorBioText:
      "Wendy Rose Gould is a lifestyle journalist based in Phoenix, Arizona. She has a bachelor's degree in editorial journalism from Franklin...",
  },
  cat: {
    title: "How to tell if your cat is overweight: A step by step guide",
    tags: ["Cats", "Cat Health", "Nutrition", "Cat Guide"],
    videoImage: CatH,
    videoAlt: "Cat care and weight check guide",
    youtubeUrl: "https://www.youtube.com/results?search_query=cat+weight+check+guide",
    author: "By Wendy Rose Gould",
    date: "May 20, 2026",
    introParagraphs: [
      "Checking your cat's body condition regularly helps catch gradual weight gain early. Because cats hide discomfort well, a calm weekly hands-on check is one of the easiest ways to support long-term mobility and energy.",
      "Healthy portion control and daily interactive play go hand in hand—especially for indoor cats whose daily activity is naturally lower than outdoor cats.",
    ],
    suppliesTitle: "Supplies for Checking & Supporting Cat Health",
    supplies: [
      "A kitchen or pet weighing scale",
      "Measured daily food scoop or bowl",
      "Interactive wand or feather toy",
      "Fresh water bowl or fountain",
      "Patience and calm handling",
    ],
    guideTitle: "How to Check & Manage Your Cat's Weight",
    guideIntro:
      "Follow these simple steps at home to check rib feel, waist shape, and daily feeding routines.",
    steps: [
      {
        id: "start-quiet-space",
        heading: "1. Start in a Quiet Space",
        image: bkitten,
        caption:
          "Choose a calm room where your cat feels relaxed so you can gently stroke their sides without rushing.",
      },
      {
        id: "have-dog-sit",
        heading: "2. Feel Along the Ribcage Gently",
        image: CatH,
        caption:
          "Run your fingertips lightly over your cat's ribs. You should feel them easily under a thin layer of fat without pressing hard.",
      },
      {
        id: "reward-after-seconds",
        heading: "3. Check the Waistline From Above",
        image: bkitten,
        caption:
          "Look down at your cat while they stand. A healthy cat usually shows a gentle tuck behind the ribs rather than a straight or bulging outline.",
      },
      {
        id: "repeat-increase-delay",
        heading: "4. Measure Daily Portions Consistently",
        image: Dfood,
        caption:
          "Avoid guessing scoops—measure meals accurately according to your cat's target weight and vet guidance.",
      },
      {
        id: "introduce-stay-command",
        heading: "5. Add Short Daily Play Sessions",
        image: CatH,
        caption:
          "Two or three brief play sessions each day keep indoor cats active and mentally engaged.",
        proTip:
          "Always make gradual diet changes with your vet's advice so your cat loses weight safely and steadily.",
      },
    ],
    avoidTitle: "Things to Avoid",
    avoidIntro: "Keep weight management safe by avoiding common feeding mistakes:",
    avoidItems: [
      {
        bold: "Don't crash-diet cats:",
        text: "Rapid weight loss or fasting can be risky for cats—changes should always be gradual.",
      },
      {
        bold: "Don't overdo treats:",
        text: "Keep treats to a small fraction of daily calories and count them toward daily intake.",
      },
    ],
    faqTitle: "Cat Weight & Care FAQs",
    faqs: [
      {
        q: "How often should I weigh my cat?",
        a: "Checking weight every two to four weeks helps track trends clearly without daily fluctuations causing worry.",
      },
      {
        q: "Do indoor cats need different routines?",
        a: "Indoor cats often benefit from puzzle feeders, vertical perches, and scheduled play to stay active.",
      },
    ],
    bottomLineTitle: "The Bottom Line",
    bottomLineParagraphs: [
      "Small daily habits—measured meals, active play, and regular check-ins—make a big difference in keeping your cat comfortable and healthy.",
    ],
    authorBioName: "Wendy Rose Gould",
    authorBioImage: CatH,
    authorBioText:
      "Wendy Rose Gould is a lifestyle journalist covering pet care, wellness, and practical home routines.",
  },
};

function buildFallbackArticle(slug) {
  const cleanSlug = String(slug || "dog").toLowerCase();
  const label = cleanSlug
    .split("-")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  const imageMap = {
    dog: manwithdog,
    cat: CatH,
    horse: bhorse,
    "small-pet": bhamster,
    bird: bbird,
    fish: bfish,
    reptile: breptile,
    wildlife: bwildlife,
    "farm-animals": bcow,
  };

  const heroImg = imageMap[cleanSlug] || manwithdog;

  return {
    title: `${label} Care Guide: Essential Tips & Daily Routines`,
    tags: [label, "Care Guide", "Daily Routine", "Pet Tips"],
    videoImage: heroImg,
    videoAlt: `${label} care video guide`,
    youtubeUrl: `https://www.youtube.com/results?search_query=${encodeURIComponent(
      `${label} pet care guide`
    )}`,
    author: "By Wendy Rose Gould",
    date: "May 20, 2026",
    introParagraphs: [
      `Building a steady routine for ${label.toLowerCase()} care helps keep your animals comfortable, active, and well-supported every day.`,
      `Consistent observation, clean surroundings, and age-appropriate nutrition are the foundation of reliable care across seasons.`,
    ],
    suppliesTitle: `Supplies for ${label} Care`,
    supplies: [
      "Clean, well-ventilated space",
      "Fresh water and balanced daily nutrition",
      "Safe enrichment and routine care tools",
      "15–30 minutes of daily check-in time",
      "Patience and consistency",
    ],
    guideTitle: `How to Care for ${label}`,
    guideIntro: `Follow these practical steps to maintain a healthy everyday routine for ${label.toLowerCase()}.`,
    steps: [
      {
        id: "start-quiet-space",
        heading: "1. Start in a Calm, Familiar Space",
        image: heroImg,
        caption: `Begin routines in a calm environment where ${label.toLowerCase()} feel safe and relaxed.`,
      },
      {
        id: "have-dog-sit",
        heading: "2. Keep Daily Basics Consistent",
        image: Dfood,
        caption:
          "Consistent feeding times, clean water, and tidy surroundings help reduce stress and build trust.",
      },
      {
        id: "reward-after-seconds",
        heading: "3. Encourage Positive Habits Gradually",
        image: Training,
        caption:
          "Introduce new habits step by step with calm encouragement and steady reinforcement.",
        proTip:
          "Keep daily sessions short and calm so routines stay enjoyable and easy to follow.",
      },
    ],
    avoidTitle: "Things to Avoid",
    avoidIntro: "Avoid sudden changes or unsafe setups during routine care:",
    avoidItems: [
      {
        bold: "Don't rush changes:",
        text: "Adjust schedules and environments gradually so animals can adapt comfortably.",
      },
      {
        bold: "Don't skip routine checks:",
        text: "Quick daily checks help spot small changes in comfort or habits early.",
      },
    ],
    faqTitle: `${label} Care FAQs`,
    faqs: [
      {
        q: "How often should routines be reviewed?",
        a: "Review feeding, comfort, and daily habits seasonally or whenever routines change.",
      },
      {
        q: "Where can I read more related guides?",
        a: "Browse the Read more cards below or use the Recent Articles list on the right to explore other topics.",
      },
    ],
    bottomLineTitle: "The Bottom Line",
    bottomLineParagraphs: [
      `Thoughtful everyday care and calm routines keep ${label.toLowerCase()} thriving year-round.`,
    ],
    authorBioName: "Wendy Rose Gould",
    authorBioImage: heroImg,
    authorBioText:
      "Wendy Rose Gould is a lifestyle journalist writing practical guides on pet care, routines, and animal wellbeing.",
  };
}

function getImgSrc(img) {
  if (!img) return "";
  return typeof img === "string" ? img : img.src || "";
}

export default function BlogDeatilPage() {
  const params = useParams();
  const router = useRouter();
  const readMoreScrollRef = useRef(null);
  const slug = params?.slug ? String(params.slug) : "dog";

  const [sidebarSearch, setSidebarSearch] = useState("");
  const [copiedShare, setCopiedShare] = useState(false);

  const handleScrollReadMore = (direction) => {
    if (!readMoreScrollRef.current) return;
    readMoreScrollRef.current.scrollBy({
      left: direction === "left" ? -320 : 320,
      behavior: "smooth",
    });
  };

  const article = useMemo(() => {
    return BLOG_ARTICLES_BY_SLUG[slug] || buildFallbackArticle(slug);
  }, [slug]);

  const handleOpenYoutube = () => {
    const url =
      article.youtubeUrl ||
      `https://www.youtube.com/results?search_query=${encodeURIComponent(
        article.title || "pet care"
      )}`;
    if (typeof window !== "undefined") {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  const recentArticles = useMemo(() => {
    const items = [
      {
        id: "rec-1",
        slug: "cat",
        title: "Mushroom supplements for dogs: Do they improve health?",
        excerpt:
          "Explore the potential benefits of mushroom supplements for your dog's health and wellness.",
        image: CatH,
      },
      {
        id: "rec-2",
        slug: "dog",
        title: "Mushroom supplements for dogs: Do they improve health?",
        excerpt:
          "Explore the potential benefits of mushroom supplements for your dog's health and wellness.",
        image: Dfood,
      },
      {
        id: "rec-3",
        slug: "dog",
        title: "Mushroom supplements for dogs: Do they improve health?",
        excerpt:
          "Explore the potential benefits of mushroom supplements for your dog's health and wellness.",
        image: Training,
      },
    ];

    if (!sidebarSearch.trim()) return items;
    const q = sidebarSearch.trim().toLowerCase();
    const matched = items.filter(
      (i) =>
        i.title.toLowerCase().includes(q) || i.excerpt.toLowerCase().includes(q),
    );
    return matched.length ? matched : items;
  }, [sidebarSearch]);

  const handleShareClick = async () => {
    try {
      if (typeof window !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        setCopiedShare(true);
        setTimeout(() => setCopiedShare(false), 1800);
      }
    } catch {
      setCopiedShare(false);
    }
  };

  const jumpLinks = [
    { label: article.suppliesTitle, href: "#supplies-section" },
    { label: article.guideTitle, href: "#guide-section" },
    { label: article.avoidTitle, href: "#avoid-section" },
    { label: article.faqTitle, href: "#faq-section" },
    { label: article.bottomLineTitle, href: "#bottom-line-section" },
  ];

  const heroVideoSrc = getImgSrc(article.videoImage);
  const ytIconSrc = getImgSrc(youtubeIcon);
  const leftArrowSrc = getImgSrc(leftarrow);
  const rightArrowSrc = getImgSrc(rightarrow);
  const logoPawSrc = getImgSrc(LogoPaw);

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-white flex flex-col">
      <Notification />
      <Navbar />
      <Choose />

      <div className="w-full max-w-full px-4 sm:px-6 md:px-12 lg:px-20 xl:px-24">
        <Multibanner
          title="Blog Detail"
          subtitle="Home / Blog Page / Blog Detail"
        />
      </div>

      {/* Main Content + Right Sidebar */}
      <main className="w-full max-w-full flex-1 px-4 sm:px-6 md:px-12 lg:px-20 xl:px-24 pt-6 sm:pt-8 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left / Main Article Column */}
          <article className="lg:col-span-8 min-w-0">
            <h1 className="text-xl sm:text-2xl md:text-[26px] font-bold text-gray-900 leading-snug">
              {article.title}
            </h1>

            {/* Tags + Share Pill */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-fifth px-3 py-1 text-[11px] font-medium text-primary"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={handleShareClick}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-3.5 py-1 text-[11px] font-semibold text-white hover:opacity-90 transition cursor-pointer"
              >
                <span>{copiedShare ? "Copied" : "Share"}</span>
                <span aria-hidden="true">↗</span>
              </button>
            </div>

            {/* Video Section (Click to Navigate to YouTube) */}
            <div className="mt-5">
              <div
                onClick={handleOpenYoutube}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleOpenYoutube();
                  }
                }}
                className="group relative w-full aspect-video overflow-hidden rounded-2xl bg-fifth border border-gray-100 cursor-pointer"
              >
                {heroVideoSrc ? (
                  <img
                    src={heroVideoSrc}
                    alt={article.videoAlt || article.title}
                    className="h-full w-full object-cover group-hover:scale-[1.02] transition duration-300"
                  />
                ) : null}

                {/* YouTube Icon Overlay (Group 2085670416.png) */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/20 transition">
                  {ytIconSrc ? (
                    <img
                      src={ytIconSrc}
                      alt="Watch on YouTube"
                      className="w-14 sm:w-16 h-auto object-contain group-hover:scale-105 transition"
                    />
                  ) : null}
                </div>

                {/* Watch on YouTube Badge */}
                <div className="absolute bottom-3 left-3 rounded-md bg-black/75 px-2.5 py-1 text-[10px] font-medium text-white">
                  Watch on YouTube
                </div>
              </div>

              {/* Author & Date Row */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-gray-100 text-[11px] text-third">
                <div className="flex items-center gap-1.5">
                  <span className="text-primary font-semibold">✎</span>
                  <span>{article.author}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-primary">📅</span>
                  <span>{article.date}</span>
                </div>
              </div>
            </div>

            {/* Jump to Section */}
            <div className="mt-5">
              <h2 className="text-sm font-bold text-gray-900">Jump to section</h2>
              <ul className="mt-2 space-y-1.5 text-xs">
                {jumpLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="inline-flex items-center gap-1.5 text-primary hover:underline"
                    >
                      <span className="text-[11px]">↓</span>
                      <span>{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Intro Paragraphs */}
            <div className="mt-5 space-y-3.5 text-xs sm:text-[13px] text-third leading-relaxed">
              {article.introParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Supplies Section */}
            <section
              id="supplies-section"
              className="mt-8 pt-5 border-t border-gray-100 scroll-mt-24"
            >
              <h2 className="text-lg sm:text-xl font-bold text-gray-900">
                {article.suppliesTitle}
              </h2>
              <ul className="mt-3 space-y-2 text-xs sm:text-[13px] text-third">
                {article.supplies.map((supply, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{supply}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Step-by-Step Guide Section */}
            <section
              id="guide-section"
              className="mt-8 pt-5 border-t border-gray-100 scroll-mt-24"
            >
              <h2 className="text-lg sm:text-xl font-bold text-gray-900">
                {article.guideTitle}
              </h2>
              <p className="mt-2 text-xs sm:text-[13px] text-third leading-relaxed">
                {article.guideIntro}
              </p>

              <div className="mt-6 space-y-7">
                {article.steps.map((step) => {
                  const stepImgSrc = getImgSrc(step.image);
                  return (
                    <div key={step.id} id={step.id} className="scroll-mt-24">
                      <h3 className="text-sm sm:text-[15px] font-bold text-primary">
                        {step.heading}
                      </h3>

                      <div className="mt-2.5 w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl bg-fifth overflow-hidden">
                        {stepImgSrc ? (
                          <img
                            src={stepImgSrc}
                            alt={step.heading}
                            className="h-full w-full object-cover"
                          />
                        ) : null}
                      </div>

                      <p className="mt-2.5 text-xs sm:text-[13px] text-third leading-relaxed">
                        {step.caption}
                      </p>

                      {step.proTip && (
                        <p className="mt-2 text-xs sm:text-[13px] text-third leading-relaxed">
                          <strong className="font-bold text-gray-900">
                            Pro Tip:{" "}
                          </strong>
                          {step.proTip}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Things to Avoid Section */}
            <section
              id="avoid-section"
              className="mt-9 pt-5 border-t border-gray-100 scroll-mt-24"
            >
              <h2 className="text-lg sm:text-xl font-bold text-gray-900">
                {article.avoidTitle}
              </h2>
              <p className="mt-2 text-xs sm:text-[13px] text-third leading-relaxed">
                {article.avoidIntro}
              </p>
              <ul className="mt-3 space-y-2.5 text-xs sm:text-[13px] text-third">
                {article.avoidItems.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>
                      <strong className="font-bold text-gray-900">
                        {item.bold}{" "}
                      </strong>
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            {/* FAQs Section */}
            <section
              id="faq-section"
              className="mt-9 pt-5 border-t border-gray-100 scroll-mt-24"
            >
              <h2 className="text-lg sm:text-xl font-bold text-gray-900">
                {article.faqTitle}
              </h2>
              <div className="mt-4 space-y-5">
                {article.faqs.map((faq, idx) => (
                  <div key={idx}>
                    <h3 className="text-xs sm:text-[13px] font-bold text-gray-900">
                      {faq.q}
                    </h3>
                    <div className="mt-1.5 space-y-2 text-xs sm:text-[13px] text-third leading-relaxed">
                      {faq.a.split("\n\n").map((p, pIdx) => (
                        <p key={pIdx}>{p}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* The Bottom Line Section */}
            <section
              id="bottom-line-section"
              className="mt-9 pt-5 border-t border-gray-100 scroll-mt-24"
            >
              <h2 className="text-lg sm:text-xl font-bold text-gray-900">
                {article.bottomLineTitle}
              </h2>
              <div className="mt-2.5 space-y-3 text-xs sm:text-[13px] text-third leading-relaxed">
                {article.bottomLineParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {/* Author Bio Box */}
              <div className="mt-6 pt-5 border-t border-gray-100 flex items-start gap-3.5">
                {getImgSrc(article.authorBioImage) ? (
                  <img
                    src={getImgSrc(article.authorBioImage)}
                    alt={article.authorBioName}
                    className="h-11 w-11 shrink-0 rounded-full object-cover border border-gray-200"
                  />
                ) : null}
                <div className="min-w-0">
                  <p className="text-xs font-bold text-gray-900">
                    {article.authorBioName}
                  </p>
                  <p className="mt-1 text-[11px] text-third leading-relaxed">
                    {article.authorBioText}
                  </p>
                  <button
                    type="button"
                    onClick={() => router.push("/blog-page")}
                    className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:underline cursor-pointer"
                  >
                    <span>See More</span>
                    <span>↓</span>
                  </button>
                </div>
              </div>
            </section>
          </article>

          {/* Right Sidebar: Search + Recent Articles */}
          <aside className="lg:col-span-4 min-w-0 space-y-6 lg:sticky lg:top-24">
            {/* Search Box */}
            <div className="relative">
              <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-gray-400">
                🔍
              </span>
              <input
                type="text"
                value={sidebarSearch}
                onChange={(e) => setSidebarSearch(e.target.value)}
                placeholder="Search"
                className="w-full rounded-lg border border-gray-200 bg-white pl-9 pr-3.5 py-2 text-xs text-gray-800 placeholder-gray-400 outline-none focus:border-primary transition"
              />
            </div>

            {/* Recent Articles */}
            <div>
              <h2 className="text-sm font-bold text-primary mb-3">
                Recent Articles
              </h2>
              <div className="space-y-3">
                {recentArticles.map((rec) => {
                  const thumbSrc = getImgSrc(rec.image);
                  return (
                    <button
                      key={rec.id}
                      type="button"
                      onClick={() => router.push(`/blog-detail-page/${rec.slug}`)}
                      className="w-full flex items-start gap-3 rounded-xl border border-gray-100 bg-white p-2.5 text-left hover:border-primary/40 hover:shadow-2xs transition cursor-pointer"
                    >
                      <div className="h-14 w-16 shrink-0 overflow-hidden rounded-lg bg-fifth">
                        {thumbSrc ? (
                          <img
                            src={thumbSrc}
                            alt={rec.title}
                            className="h-full w-full object-cover"
                          />
                        ) : null}
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="text-xs font-bold text-gray-900 leading-snug line-clamp-2">
                          {rec.title}
                        </h3>
                        <p className="mt-1 text-[10px] sm:text-[11px] text-third leading-snug line-clamp-2">
                          {rec.excerpt}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>

        {/* Read More Section (text-sixth + LogoPaw.png + leftarrow.png & rightarrow.png Scroll) */}
        <section className="mt-12 pt-8 border-t border-gray-100">
          <div className="flex items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-1.5">
              <h2 className="text-lg sm:text-xl font-bold text-sixth">
                Read more
              </h2>
              {logoPawSrc ? (
                <img
                  src={logoPawSrc}
                  alt=""
                  className="h-4 w-4 object-contain -mt-2"
                />
              ) : null}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleScrollReadMore("left")}
                aria-label="Scroll articles left"
                className="cursor-pointer hover:opacity-80 active:scale-95 transition"
              >
                {leftArrowSrc ? (
                  <img
                    src={leftArrowSrc}
                    alt="Previous"
                    className="w-7 h-7 object-contain block"
                  />
                ) : null}
              </button>
              <button
                type="button"
                onClick={() => handleScrollReadMore("right")}
                aria-label="Scroll articles right"
                className="cursor-pointer hover:opacity-80 active:scale-95 transition"
              >
                {rightArrowSrc ? (
                  <img
                    src={rightArrowSrc}
                    alt="Next"
                    className="w-7 h-7 object-contain block"
                  />
                ) : null}
              </button>
            </div>
          </div>

          <div
            ref={readMoreScrollRef}
            className="flex lg:grid lg:grid-cols-4 gap-4 md:gap-5 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {RELATED_BLOG_CARDS.map((card) => (
              <div
                key={card.id}
                onClick={() => router.push(`/blog-detail-page/${card.slug}`)}
                className="w-[260px] sm:w-[290px] lg:w-auto shrink-0 cursor-pointer"
              >
                <ArticleCard
                  image={card.image}
                  badge={card.badge}
                  title={card.title}
                  description={card.description}
                  actionText={card.actionText}
                />
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

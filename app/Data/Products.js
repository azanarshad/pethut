// app/Data/Products.js
// 270 products: 30 products for each of the 9 shop brands.

const demoDetails = {
  food: {
    ingredients: ["Chicken", "Rice", "Vegetables", "Fish oil"],
    nutrition: { protein: "28%", fat: "15%", fibre: "3%", ash: "7%" },
    guide: { age: "Adult", size: "Medium", weight: "5kg - 10kg", feeding: "Follow the serving guide on the product packaging." },
    deliveryInfo: "Standard delivery in 1-3 working days.",
    returns: "Eligible products can be returned within 30 days.",
  },
  catFood: {
    ingredients: ["Chicken", "Salmon", "Fish oil", "Rice"],
    nutrition: { protein: "32%", fat: "14%", fibre: "2.5%", ash: "8%" },
    guide: { age: "Adult", size: "Small", weight: "3kg - 6kg", feeding: "Follow the serving guide on the product packaging." },
    deliveryInfo: "Cat food delivery in 1-3 working days.",
    returns: "Eligible products can be returned within 30 days.",
  },
  treat: {
    ingredients: ["Chicken", "Vegetables", "Oat flour", "Natural flavouring"],
    nutrition: { protein: "22%", fat: "12%", fibre: "3%", ash: "6%" },
    guide: { age: "All ages", size: "All sizes", weight: "All weights", feeding: "Serve as an occasional treat." },
    deliveryInfo: "Treats delivered in 1-3 working days.",
    returns: "Eligible unopened items can be returned within 30 days.",
  },
  toy: {
    ingredients: ["Durable fabric", "Natural rubber", "Safe play materials"],
    nutrition: { protein: "N/A", fat: "N/A", fibre: "N/A", ash: "N/A" },
    guide: { age: "All ages", size: "All sizes", weight: "All weights", feeding: "Use for supervised play and choose a suitable size." },
    deliveryInfo: "Toy delivered in 1-3 working days.",
    returns: "Eligible unused toys can be returned within 30 days.",
  },
  accessory: {
    ingredients: ["Durable materials", "Pet-safe components"],
    nutrition: { protein: "N/A", fat: "N/A", fibre: "N/A", ash: "N/A" },
    guide: { age: "All ages", size: "All sizes", weight: "All weights", feeding: "Use according to the product instructions." },
    deliveryInfo: "Standard delivery in 1-3 working days.",
    returns: "Eligible unused items can be returned within 30 days.",
  },
};

const makeProduct = ({
  id, name, brand, price, oldPrice, rating, category, pet, rossicon,
  badge, description, sizes, flavours = [], image, type = "food",
}) => {
  const numericPrice = Number(String(price).replace(/[£,]/g, ""));

  const detailType =
    type === "catFood" ? "catFood"
    : type === "treat" ? "treat"
    : type === "toy" ? "toy"
    : type === "accessory" ? "accessory"
    : "food";

  return {
    id,
    name,
    brand,
    price,
    oldPrice,
    rating,
    category,
    pet,
    rossicon,
    badge,
    description,

    images: [
      `/products/${image}-1.png`,
      `/products/${image}-2.png`,
      `/products/${image}-3.png`,
    ],

    sizes,
    flavours,
    defaultSize: sizes[0],
    defaultFlavour: flavours[0] || "",

    stock: "In Stock",
    delivery: "FREE 1-3 Day delivery",

    details: demoDetails[detailType],

    hutPass: {
      thisOrder: `£${(numericPrice * 0.9).toFixed(2)}`,
      saveText: "Save 10% today",
      futurePrice: `£${(numericPrice * 0.95).toFixed(2)}`,
      futureOff: "5%",
      benefits: [
        "Save on every repeat order",
        "Choose your delivery schedule",
        "Skip, change, or cancel anytime",
      ],
    },

    buyOnce: {
      price,
      unit: "See pack size",
    },

    offers: [],
  };
};

// 30 product designs using existing images from /public/products.
const productTemplates = [
  { name: "Premium Natural Dog Food", price: "£19.99", oldPrice: "£24.99", rating: "4.8", category: "Foods & Treats", pet: "Dog", badge: "NEW", description: "Complete daily nutrition for adult dogs.", sizes: ["2kg", "5kg", "10kg"], flavours: ["Chicken", "Beef", "Lamb"], image: "dog-food", type: "food" },

  { name: "Adult Cat Food with Chicken", price: "£14.99", oldPrice: "£18.99", rating: "4.6", category: "Foods & Treats", pet: "Cat", badge: "FOOD & TREATS", description: "Tasty complete food for adult cats.", sizes: ["1.5kg", "3kg", "7kg"], flavours: ["Chicken", "Tuna", "Salmon"], image: "cat-food", type: "catFood" },

  { name: "Healthy Puppy Food", price: "£12.99", oldPrice: "£15.99", rating: "4.7", category: "Foods & Treats", pet: "Dog", badge: "NEW", description: "Balanced nutrition to support growing puppies.", sizes: ["2kg", "5kg", "10kg"], flavours: ["Chicken", "Turkey"], image: "puppy-food", type: "food" },

  { name: "Grain Free Adult Dog Food", price: "£22.99", oldPrice: "£27.99", rating: "4.9", category: "Foods & Treats", pet: "Dog", badge: "BEST SELLER", description: "Grain-free food made for adult dogs.", sizes: ["2kg", "6kg", "12kg"], flavours: ["Chicken", "Salmon"], image: "grain-free", type: "food" },

  { name: "Indoor Cat Complete Food", price: "£16.99", oldPrice: "£19.99", rating: "4.7", category: "Foods & Treats", pet: "Cat", badge: "FOOD & TREATS", description: "Daily nutrition for indoor adult cats.", sizes: ["1.5kg", "3kg", "6kg"], flavours: ["Chicken", "Salmon"], image: "indoor-cat", type: "catFood" },

  { name: "Ocean Fish Cat Food", price: "£11.99", oldPrice: "£14.99", rating: "4.8", category: "Foods & Treats", pet: "Cat", badge: "NEW", description: "Fish-based complete food for cats.", sizes: ["1kg", "2kg", "4kg"], flavours: ["Ocean Fish", "Salmon"], image: "ocean-fish", type: "catFood" },

  { name: "Adult Lamb Dog Food", price: "£21.49", oldPrice: "£25.99", rating: "4.6", category: "Foods & Treats", pet: "Dog", badge: "FOOD & TREATS", description: "Lamb-based food for adult dogs.", sizes: ["2kg", "5kg", "10kg"], flavours: ["Lamb", "Turkey"], image: "lamb-dog", type: "food" },

  { name: "Kitten Chicken Food", price: "£13.49", oldPrice: "£16.49", rating: "4.7", category: "Foods & Treats", pet: "Cat", badge: "NEW", description: "Nutrition designed for growing kittens.", sizes: ["1kg", "2kg", "4kg"], flavours: ["Chicken"], image: "kitten-food", type: "catFood" },

  { name: "Salmon Adult Dog Food", price: "£26.99", oldPrice: "£31.99", rating: "4.9", category: "Foods & Treats", pet: "Dog", badge: "BEST SELLER", description: "Premium salmon recipe for adult dogs.", sizes: ["2kg", "6kg", "12kg"], flavours: ["Salmon"], image: "salmon-dog", type: "food" },

  { name: "Chicken Cat Treats", price: "£3.99", oldPrice: "£4.99", rating: "4.8", category: "Foods & Treats", pet: "Cat", badge: "FOOD & TREATS", description: "Crunchy treats for rewarding your cat.", sizes: ["60g", "120g", "180g"], flavours: ["Chicken", "Cheese"], image: "cat-treats", type: "treat" },

  { name: "Natural Puppy Treats", price: "£5.99", oldPrice: "£7.49", rating: "4.7", category: "Foods & Treats", pet: "Dog", badge: "NEW", description: "Tasty natural treats for puppies.", sizes: ["80g", "150g", "300g"], flavours: ["Chicken", "Beef"], image: "puppy-treats", type: "treat" },

  { name: "Tuna Adult Cat Food", price: "£8.99", oldPrice: "£10.99", rating: "4.5", category: "Foods & Treats", pet: "Cat", badge: "FOOD & TREATS", description: "Tuna-flavoured wet food for adult cats.", sizes: ["6 Pack", "12 Pack", "24 Pack"], flavours: ["Tuna", "Salmon"], image: "tuna-cat", type: "catFood" },

  { name: "Senior Dog Food", price: "£18.99", oldPrice: "£22.99", rating: "4.6", category: "Foods & Treats", pet: "Dog", badge: "FOOD & TREATS", description: "Balanced nutrition for senior dogs.", sizes: ["2kg", "5kg", "10kg"], flavours: ["Chicken"], image: "senior-dog", type: "food" },

  { name: "Grain Free Cat Food", price: "£20.99", oldPrice: "£24.99", rating: "4.9", category: "Foods & Treats", pet: "Cat", badge: "NEW", description: "Grain-free complete food for adult cats.", sizes: ["1.5kg", "3kg", "5kg"], flavours: ["Turkey", "Chicken"], image: "grain-cat", type: "catFood" },

  { name: "Beef Dog Training Treats", price: "£4.99", oldPrice: "£6.49", rating: "4.6", category: "Foods & Treats", pet: "Dog", badge: "NEW", description: "Small tasty treats for dog training.", sizes: ["100g", "200g"], flavours: ["Beef", "Chicken"], image: "beef-treats", type: "treat" },

  { name: "Interactive Feather Cat Toy", price: "£8.99", oldPrice: "£11.99", rating: "4.7", category: "New", pet: "Cat", badge: "NEW", description: "Interactive feather toy for playful cats.", sizes: ["Small", "Medium", "Large"], image: "feather-toy", type: "toy" },

  { name: "Durable Rubber Dog Chew Toy", price: "£10.99", oldPrice: "£13.99", rating: "4.8", category: "New", pet: "Dog", badge: "BEST SELLER", description: "Durable rubber chew toy for dogs.", sizes: ["Small", "Medium", "Large"], image: "rubber-toy", type: "toy" },

  { name: "Plush Squeaky Dog Toy", price: "£6.99", oldPrice: "£8.99", rating: "4.5", category: "New", pet: "Dog", badge: "NEW", description: "Soft plush toy with a squeaker.", sizes: ["Small", "Medium"], image: "plush-toy", type: "toy" },

  { name: "Catnip Mouse Toy Set", price: "£4.49", oldPrice: "£5.99", rating: "4.6", category: "New", pet: "Cat", badge: "NEW", description: "Mouse-shaped toys for active cats.", sizes: ["2 Pack", "4 Pack", "6 Pack"], image: "mouse-toy", type: "toy" },

  { name: "Puppy Rope Tug Toy", price: "£5.99", oldPrice: "£7.49", rating: "4.7", category: "New", pet: "Dog", badge: "NEW", description: "Rope toy for interactive puppy play.", sizes: ["Small", "Medium", "Large"], image: "rope-toy", type: "toy" },

  { name: "Electronic Moving Cat Toy", price: "£17.99", oldPrice: "£21.99", rating: "4.8", category: "New", pet: "Cat", badge: "BEST SELLER", description: "Moving interactive toy to entertain indoor cats.", sizes: ["One Size"], image: "moving-cat", type: "toy" },

  { name: "Dog Tennis Ball Set", price: "£7.99", oldPrice: "£9.99", rating: "4.7", category: "New", pet: "Dog", badge: "NEW", description: "Tennis balls for outdoor fetch games.", sizes: ["2 Pack", "4 Pack", "6 Pack"], image: "tennis-ball", type: "toy" },

  { name: "Cat Scratching Ball", price: "£9.49", oldPrice: "£11.99", rating: "4.6", category: "New", pet: "Cat", badge: "NEW", description: "Scratching and rolling toy for curious cats.", sizes: ["One Size"], image: "scratching-ball", type: "toy" },

  { name: "Plush Teddy Dog Toy", price: "£12.99", oldPrice: "£15.99", rating: "4.8", category: "New", pet: "Dog", badge: "BEST SELLER", description: "Soft plush teddy toy for dogs.", sizes: ["Small", "Medium", "Large"], image: "teddy-toy", type: "toy" },

  { name: "Cat Tunnel Play Toy", price: "£14.99", oldPrice: "£18.99", rating: "4.7", category: "New", pet: "Cat", badge: "NEW", description: "Collapsible play tunnel for cats.", sizes: ["One Size"], image: "cat-tunnel", type: "toy" },

  { name: "Dog Treat Puzzle Toy", price: "£19.99", oldPrice: "£24.99", rating: "4.9", category: "New", pet: "Dog", badge: "BEST SELLER", description: "Interactive puzzle toy for mental stimulation.", sizes: ["Level 1", "Level 2", "Level 3"], image: "puzzle-toy", type: "toy" },

  { name: "Cat Wand Teaser Toy", price: "£6.49", oldPrice: "£8.49", rating: "4.5", category: "New", pet: "Cat", badge: "NEW", description: "Wand toy for interactive play with cats.", sizes: ["One Size"], image: "wand-toy", type: "toy" },

  { name: "Rubber Puppy Play Ball", price: "£8.49", oldPrice: "£10.99", rating: "4.8", category: "New", pet: "Dog", badge: "NEW", description: "Bouncy rubber ball for puppy playtime.", sizes: ["Small", "Medium", "Large"], image: "puppy-ball", type: "toy" },

  { name: "Cat Activity Circuit Toy", price: "£13.99", oldPrice: "£16.99", rating: "4.7", category: "New", pet: "Cat", badge: "BEST SELLER", description: "Activity circuit to keep cats engaged.", sizes: ["One Size"], image: "activity-circuit", type: "toy" },

  { name: "Dog Flying Disc Toy", price: "£11.99", oldPrice: "£14.99", rating: "4.6", category: "New", pet: "Dog", badge: "NEW", description: "Lightweight flying disc for outdoor games.", sizes: ["Small", "Large"], image: "flying-disc", type: "toy" },
];

const shopBrands = [
  "PetHut",
  "Paws & Play",
  "Barkwell",
  "PC",
  "PawNest",
  "Weikfield",
  "Vivaria",
  "Vetkind",
  "Hutch & Homes",
];

// Generate 30 products for each brand with unique IDs.
export const products = shopBrands.flatMap((shopBrand, brandIndex) =>
  productTemplates.map((template, templateIndex) => {
    const id = brandIndex * 30 + templateIndex + 1;
    const isOriginalPetHutSet = brandIndex === 0;

    return makeProduct({
      ...template,
      id,
      brand: shopBrand,

      name: isOriginalPetHutSet
        ? template.name
        : `${shopBrand} ${template.name}`,

      rossicon: templateIndex % 2 === 1,

      price: `£${(
        Number(template.price.replace("£", "")) + brandIndex * 0.5
      ).toFixed(2)}`,

      oldPrice: `£${(
        Number(template.oldPrice.replace("£", "")) + brandIndex * 0.5
      ).toFixed(2)}`,

      image: template.image,
    });
  })
);
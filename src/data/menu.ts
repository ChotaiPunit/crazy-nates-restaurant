import type { MenuItem, MenuCategory, MenuCategoryMeta } from "@/lib/types";

export const menuCategories: MenuCategoryMeta[] = [
  {
    id: "tacos",
    label: "Tacos",
    description: "Handcrafted on house-made tortillas",
    emoji: "🌮",
  },
  {
    id: "burritos",
    label: "Burritos",
    description: "Loaded California-style wraps",
    emoji: "🌯",
  },
  {
    id: "bowls",
    label: "Bowls",
    description: "Fresh, nourishing bowls",
    emoji: "🥣",
  },
  {
    id: "nachos",
    label: "Nachos",
    description: "Crispy, loaded, shareable",
    emoji: "🧀",
  },
  {
    id: "quesadillas",
    label: "Quesadillas",
    description: "Golden, cheesy perfection",
    emoji: "🫓",
  },
  {
    id: "drinks",
    label: "Drinks",
    description: "Craft cocktails & cold beers",
    emoji: "🍹",
  },
];

export const menuItems: MenuItem[] = [
  // ─── Tacos ───────────────────────────────────────────────────────────────
  {
    id: "taco-crazy-nates",
    name: "Crazy Nate's Style Tacos",
    description:
      "Our signature taco — double corn tortilla, your choice of protein, house salsa verde, pickled onions, fresh cilantro.",
    ingredients: ["Corn tortilla", "Choice of protein", "House salsa verde", "Pickled red onion", "Cilantro", "Lime"],
    price: 4.5,
    currency: "€",
    image: "/tacos.png",
    tags: ["bestseller"],
    category: "tacos",
    available: true,
  },
  {
    id: "taco-street",
    name: "Street Style Tacos",
    description:
      "Classic Baja street tacos — small corn tortillas, seasoned meat, white onion, fresh cilantro, hot sauce.",
    ingredients: ["Corn tortilla", "Seasoned carne asada", "White onion", "Cilantro", "Salsa roja"],
    price: 4.0,
    currency: "€",
    image: "/tacos.png",
    tags: [],
    category: "tacos",
    available: true,
  },
  {
    id: "taco-bean-cheese",
    name: "Bean & Cheese Tacos",
    description:
      "Creamy refried black beans, Oaxacan cheese, crispy onions, and smoky chipotle crema on warm corn tortillas.",
    ingredients: ["Corn tortilla", "Refried black beans", "Oaxacan cheese", "Crispy onion", "Chipotle crema"],
    price: 3.5,
    currency: "€",
    image: "/tacos.png",
    tags: ["vegetarian"],
    category: "tacos",
    available: true,
  },

  // ─── Burritos ─────────────────────────────────────────────────────────────
  {
    id: "burrito-san-diego",
    name: "San Diego Style",
    description:
      "The OG cali burrito — rice, pinto beans, carne asada, guac, pico, sour cream, and crispy fries inside.",
    ingredients: ["Flour tortilla", "Rice", "Pinto beans", "Carne asada", "Guacamole", "Pico de gallo", "Sour cream", "Fries"],
    price: 11.0,
    currency: "€",
    image: "/burrito.png",
    tags: ["bestseller"],
    category: "burritos",
    available: true,
  },
  {
    id: "burrito-long-beach",
    name: "Long Beach Style",
    description:
      "Grilled chicken, Mexican rice, black beans, roasted corn salsa, cheese, and house-made tomatillo sauce.",
    ingredients: ["Flour tortilla", "Grilled chicken", "Mexican rice", "Black beans", "Roasted corn", "Tomatillo sauce", "Cheese"],
    price: 12.0,
    currency: "€",
    image: "/burrito.png",
    tags: [],
    category: "burritos",
    available: true,
  },
  {
    id: "burrito-la",
    name: "LA Style",
    description:
      "Slow-braised carnitas, Spanish rice, pinto beans, fresh guac, jalapeño crema, and salsa roja.",
    ingredients: ["Flour tortilla", "Slow-braised carnitas", "Spanish rice", "Pinto beans", "Guacamole", "Jalapeño crema"],
    price: 12.5,
    currency: "€",
    image: "/burrito.png",
    tags: ["spicy"],
    category: "burritos",
    available: true,
  },
  {
    id: "burrito-silver-lake",
    name: "Silver Lake Vegan Style",
    description:
      "Spiced jackfruit, saffron rice, black beans, roasted peppers, avocado, cashew crema, pickled cabbage.",
    ingredients: ["Flour tortilla", "Spiced jackfruit", "Saffron rice", "Black beans", "Roasted peppers", "Avocado", "Cashew crema"],
    price: 13.0,
    currency: "€",
    image: "/burrito.png",
    tags: ["vegan", "new"],
    category: "burritos",
    available: true,
  },
  {
    id: "burrito-death-valley",
    name: "Death Valley Style",
    description:
      "Our hottest burrito — ghost pepper beef, refried beans, habanero salsa, pepper jack cheese, fire crema. Not for the faint-hearted.",
    ingredients: ["Flour tortilla", "Ghost pepper beef", "Refried beans", "Habanero salsa", "Pepper jack", "Fire crema"],
    price: 15.0,
    currency: "€",
    image: "/burrito.png",
    tags: ["spicy", "bestseller"],
    category: "burritos",
    available: true,
  },

  // ─── Bowls ────────────────────────────────────────────────────────────────
  {
    id: "bowl-laguna",
    name: "Laguna Beach Keto Bowl",
    description:
      "Lettuce base, grilled chicken, avocado, pico de gallo, cheese, jalapeños, sour cream. Zero carbs, maximum flavor.",
    ingredients: ["Romaine lettuce", "Grilled chicken", "Avocado", "Pico de gallo", "Cheese", "Jalapeño", "Sour cream"],
    price: 12.0,
    currency: "€",
    image: "/tacos.png",
    tags: ["bestseller"],
    category: "bowls",
    available: true,
  },
  {
    id: "bowl-beaverton",
    name: "Beaverton Bowl",
    description:
      "Brown rice, black beans, grilled steak, roasted sweet potato, chimichurri, crumbled cotija.",
    ingredients: ["Brown rice", "Black beans", "Grilled steak", "Roasted sweet potato", "Chimichurri", "Cotija cheese"],
    price: 12.0,
    currency: "€",
    image: "/tacos.png",
    tags: [],
    category: "bowls",
    available: true,
  },
  {
    id: "bowl-santa-barbara",
    name: "Santa Barbara Bowl",
    description:
      "Quinoa, roasted corn, black beans, grilled shrimp, mango salsa, avocado, lime vinaigrette.",
    ingredients: ["Quinoa", "Roasted corn", "Black beans", "Grilled shrimp", "Mango salsa", "Avocado"],
    price: 12.0,
    currency: "€",
    image: "/tacos.png",
    tags: ["new"],
    category: "bowls",
    available: true,
  },

  // ─── Nachos ───────────────────────────────────────────────────────────────
  {
    id: "nachos-small",
    name: "Small Nachos",
    description:
      "House-fried tortilla chips, melted cheese blend, jalapeños, sour cream, guacamole, pico.",
    ingredients: ["Tortilla chips", "Cheese blend", "Jalapeños", "Sour cream", "Guacamole", "Pico de gallo"],
    price: 10.0,
    currency: "€",
    image: "/nachos.png",
    tags: ["vegetarian"],
    category: "nachos",
    available: true,
  },
  {
    id: "nachos-large",
    name: "Large Nachos",
    description:
      "Everything from the small — but loaded with carnitas, black beans, and extra guac. Perfect to share.",
    ingredients: ["Tortilla chips", "Cheese blend", "Carnitas", "Black beans", "Jalapeños", "Guacamole", "Sour cream"],
    price: 12.0,
    currency: "€",
    image: "/nachos.png",
    tags: ["bestseller"],
    category: "nachos",
    available: true,
  },
  {
    id: "nachos-macho",
    name: "Macho Nachos",
    description:
      "The ultimate nacho experience — a mountain of chips with every topping. Feeds 3–4 people. Legend status only.",
    ingredients: ["Mega tortilla chips", "Cheese blend", "Carne asada", "Carnitas", "Black beans", "Jalapeños", "Guacamole", "Crema", "Pico"],
    price: 28.0,
    currency: "€",
    image: "/nachos.png",
    tags: ["bestseller", "spicy"],
    category: "nachos",
    available: true,
  },

  // ─── Quesadillas ──────────────────────────────────────────────────────────
  {
    id: "quesadilla-classic",
    name: "Classic Quesadilla",
    description:
      "Golden-pressed flour tortilla with melted Oaxacan and cheddar blend. Served with salsa and sour cream.",
    ingredients: ["Flour tortilla", "Oaxacan cheese", "Cheddar", "Salsa", "Sour cream"],
    price: 10.0,
    currency: "€",
    image: "/burrito.png",
    tags: ["vegetarian"],
    category: "quesadillas",
    available: true,
  },
  {
    id: "quesadilla-chili-cheese",
    name: "Chili Cheese Quesadilla",
    description:
      "Spiced ground beef chili, pepper jack, diced green chilis, chipotle aioli, toasted flour tortilla.",
    ingredients: ["Flour tortilla", "Chili beef", "Pepper jack", "Green chili", "Chipotle aioli"],
    price: 12.0,
    currency: "€",
    image: "/burrito.png",
    tags: ["spicy"],
    category: "quesadillas",
    available: true,
  },
  {
    id: "quesadilla-costa-mesa",
    name: "Costa Mesa Quesadilla",
    description:
      "Grilled lobster, avocado, manchego cheese, roasted garlic, white truffle oil. Our most premium quesadilla.",
    ingredients: ["Flour tortilla", "Grilled lobster", "Avocado", "Manchego", "Roasted garlic", "Truffle oil"],
    price: 13.5,
    currency: "€",
    image: "/burrito.png",
    tags: ["new", "bestseller"],
    category: "quesadillas",
    available: true,
  },

  // ─── Drinks ───────────────────────────────────────────────────────────────
  {
    id: "drink-margarita",
    name: "House Margaritas",
    description:
      "Our classic — Olmeca Blanco tequila, fresh-squeezed lime, triple sec, agave, salt rim. Shaken to perfection.",
    ingredients: ["Olmeca Blanco tequila", "Fresh lime", "Triple sec", "Agave nectar", "Salt"],
    price: 10.0,
    currency: "€",
    image: "/margarita.png",
    tags: ["bestseller"],
    category: "drinks",
    available: true,
  },
  {
    id: "drink-paloma",
    name: "Paloma",
    description:
      "Tequila, fresh grapefruit juice, lime, agave, sparkling water, salt rim. The unofficial drink of Mexico.",
    ingredients: ["Tequila", "Fresh grapefruit juice", "Lime", "Agave", "Sparkling water"],
    price: 8.5,
    currency: "€",
    image: "/margarita.png",
    tags: [],
    category: "drinks",
    available: true,
  },
  {
    id: "drink-ranch-water",
    name: "Ranch Water",
    description:
      "Blanco tequila, fresh lime, Topo Chico sparkling water. Simple. Refreshing. Texan perfection.",
    ingredients: ["Blanco tequila", "Fresh lime", "Topo Chico sparkling water"],
    price: 8.5,
    currency: "€",
    image: "/margarita.png",
    tags: ["new"],
    category: "drinks",
    available: true,
  },
  {
    id: "drink-craft-beer",
    name: "Local Craft Beer",
    description:
      "Rotating selection of Nürnberg and Bavarian craft beers. Ask your server for today's selection.",
    ingredients: ["Local craft beer"],
    price: 4.5,
    currency: "€",
    image: "/margarita.png",
    tags: [],
    category: "drinks",
    available: true,
  },
];

export const getFeaturedItems = (): MenuItem[] =>
  menuItems.filter((item) => item.tags.includes("bestseller")).slice(0, 6);

export const getItemsByCategory = (category: MenuCategory): MenuItem[] =>
  menuItems.filter((item) => item.category === category);

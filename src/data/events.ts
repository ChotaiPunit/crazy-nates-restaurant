import type { Event } from "@/lib/types";

export const events: Event[] = [
  {
    id: "taco-tuesday",
    title: "Taco Tuesday",
    subtitle: "Every Tuesday",
    description:
      "The one you've been waiting for all week. Every Tuesday we drop our Taco Tuesday special — €2.50 tacos all night, DJ beats, and cold margaritas. Join hundreds of regulars who make Tuesday their favorite day.",
    day: "Tuesday",
    time: "17:00 – Close",
    image: "/taco-tuesday.png",
    type: "recurring",
    price: null,
    ctaLabel: "Reserve Your Spot",
    ctaHref: "#reserve",
    featured: true,
    tags: ["Weekly", "Food Special", "DJ"],
  },
  {
    id: "trivia-night",
    title: "Trivia Night",
    subtitle: "Every Wednesday",
    description:
      "Think you know everything? Prove it. Join our weekly Trivia Night — free entry, team competition, prizes for winners, and an excuse to eat tacos for dinner. Teams of 2–6. No registration needed.",
    day: "Wednesday",
    time: "19:00 – 22:00",
    image: "/taco-tuesday.png",
    type: "recurring",
    price: "Free Entry",
    ctaLabel: "Get Directions",
    ctaHref: "#locations",
    featured: false,
    tags: ["Weekly", "Free", "Teams", "Prizes"],
  },
  {
    id: "standup-comedy",
    title: "Stand-Up Comedy Night",
    subtitle: "Monthly Showcase",
    description:
      "Crazy Nate's proudly hosts Nürnberg's best stand-up comedy nights. International and local comedians performing in English and German. Limited seats — book early. Tacos and laughs guaranteed.",
    day: "Last Friday of the Month",
    time: "20:00 – 23:00",
    image: "/comedy.png",
    type: "special",
    price: "€15 per person",
    ctaLabel: "Buy Tickets",
    ctaHref: "#tickets",
    featured: true,
    tags: ["Comedy", "Monthly", "English & German", "Live Performance"],
  },
];

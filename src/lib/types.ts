// ─── Menu Types ──────────────────────────────────────────────────────────────

export type MenuTag = "vegan" | "vegetarian" | "bestseller" | "spicy" | "new";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  ingredients: string[];
  price: number;
  currency: string;
  image: string;
  tags: MenuTag[];
  category: MenuCategory;
  available: boolean;
}

export type MenuCategory =
  | "tacos"
  | "burritos"
  | "bowls"
  | "nachos"
  | "quesadillas"
  | "drinks";

export interface MenuCategoryMeta {
  id: MenuCategory;
  label: string;
  description: string;
  emoji: string;
}

// ─── Event Types ─────────────────────────────────────────────────────────────

export type EventType = "recurring" | "special";

export interface Event {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  day: string;
  time: string;
  image: string;
  type: EventType;
  price: string | null;
  ctaLabel: string;
  ctaHref: string;
  featured: boolean;
  tags: string[];
}

// ─── Location Types ───────────────────────────────────────────────────────────

export interface Location {
  id: string;
  name: string;
  neighborhood: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  phone: string;
  email: string;
  hours: OpeningHours[];
  coordinates: {
    lat: number;
    lng: number;
  };
  googleMapsUrl: string;
  reservationUrl: string;
  features: string[];
}

export interface OpeningHours {
  days: string;
  hours: string;
}

// ─── Testimonial Types ────────────────────────────────────────────────────────

export interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  location: string;
  rating: number;
  text: string;
  date: string;
  source: "google" | "tripadvisor" | "instagram";
}

// ─── Gallery Types ────────────────────────────────────────────────────────────

export type GalleryCategory = "food" | "events" | "interior" | "community";

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: GalleryCategory;
  width: number;
  height: number;
}

// ─── Contact Types ────────────────────────────────────────────────────────────

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

// ─── Nav Types ────────────────────────────────────────────────────────────────

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

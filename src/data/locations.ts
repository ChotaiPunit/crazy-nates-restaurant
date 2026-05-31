import type { Location } from "@/lib/types";

export const locations: Location[] = [
  {
    id: "johannis",
    name: "Crazy Nate's Johannis",
    neighborhood: "Johannis",
    address: "Kirchenweg 38",
    city: "Nürnberg",
    postalCode: "90419",
    country: "Germany",
    phone: "+49 911 253 711 58",
    email: "johannis@crazynates.de",
    hours: [
      { days: "Monday – Thursday", hours: "12:00 – 23:00" },
      { days: "Friday – Saturday", hours: "12:00 – 00:00" },
      { days: "Sunday", hours: "12:00 – 22:00" },
    ],
    coordinates: {
      lat: 49.4605,
      lng: 11.0573,
    },
    googleMapsUrl:
      "https://maps.google.com/?q=Kirchenweg+38,+90419+Nürnberg",
    reservationUrl: "#reserve",
    features: ["Outdoor Seating", "Events", "Full Bar", "Takeaway"],
  },
  {
    id: "woehrd",
    name: "Crazy Nate's Wöhrd",
    neighborhood: "Wöhrd",
    address: "Untere Zwingerstraße 9",
    city: "Nürnberg",
    postalCode: "90489",
    country: "Germany",
    phone: "+49 911 384 382 66",
    email: "woehrd@crazynates.de",
    hours: [
      { days: "Monday – Thursday", hours: "12:00 – 23:00" },
      { days: "Friday – Saturday", hours: "12:00 – 00:00" },
      { days: "Sunday", hours: "12:00 – 22:00" },
    ],
    coordinates: {
      lat: 49.4557,
      lng: 11.0841,
    },
    googleMapsUrl:
      "https://maps.google.com/?q=Untere+Zwingerstraße+9,+90489+Nürnberg",
    reservationUrl: "#reserve",
    features: ["Riverside Views", "Events", "Full Bar", "Catering"],
  },
];

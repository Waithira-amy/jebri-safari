// src/data/safariData.ts
export interface SafariPackage {
  id: string;
  code: string;
  name: string;
  location: string;
  description: string;
  priceUsd: number;
  days: string;
  daysNumber: number;
  tier: string;
  category: "Wildlife Safari" | "Cultural Tour";
  styles: ("Couples" | "Family" | "Group" | "Honeymoon" | "Photography")[];
  imageUrl: string;
}

export interface OfferedActivity {
  id: string;
  title: string;
  price: number; // Base USD
  pricingType: "per_person" | "flat";
  duration: string;
}

export const SAFARI_PACKAGES: SafariPackage[] = [
  {
    id: "01",
    code: "/ 01",
    name: "3-Day Serengeti & Ngorongoro Express",
    location: "Central Serengeti & Ngorongoro Crater, Tanzania",
    description:
      "Witness the endless Seronera plains and descend into the wildlife-packed Ngorongoro Crater with a private 4x4 cruiser and safari chef.",
    priceUsd: 1892,
    days: "3 Days",
    daysNumber: 3,
    tier: "Budget Camping",
    category: "Wildlife Safari",
    styles: ["Couples", "Group"],
    imageUrl:
      "https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "02",
    code: "/ 02",
    name: "5-Day Classic Northern Circuit",
    location: "Tarangire, Serengeti & Ngorongoro, Tanzania",
    description:
      "Track Tarangire elephant herds among ancient baobabs, Serengeti big cats, and the Big Five from en-suite canvas tented lodges.",
    priceUsd: 2465,
    days: "5 Days",
    daysNumber: 5,
    tier: "Standard Comfort",
    category: "Wildlife Safari",
    styles: ["Couples", "Family", "Photography"],
    imageUrl:
      "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "03",
    code: "/ 03",
    name: "7-Day Serengeti & Zanzibar Escape",
    location: "Serengeti, Ngorongoro & Zanzibar Coast, Tanzania",
    description:
      "Pair Ngorongoro and Serengeti game drives with a scenic bush flight to Zanzibar for three days of turquoise Indian Ocean relaxation.",
    priceUsd: 3881,
    days: "7 Days",
    daysNumber: 7,
    tier: "Standard Comfort",
    category: "Wildlife Safari",
    styles: ["Couples", "Honeymoon", "Family"],
    imageUrl:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "04",
    code: "/ 04",
    name: "10-Day Honeymoon Safari & Beach Retreat",
    location: "Tarangire, Serengeti, Ngorongoro & Zanzibar",
    description:
      "Celebrate in the wild with private bush dinners, a sunrise Serengeti hot-air balloon flight, and secluded Zanzibar oceanfront villas.",
    priceUsd: 6788,
    days: "10 Days",
    daysNumber: 10,
    tier: "Luxury",
    category: "Wildlife Safari",
    styles: ["Couples", "Honeymoon"],
    imageUrl:
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "05",
    code: "/ 05",
    name: "8-Day Luxury Fly-In Safari",
    location: "Arusha, Tarangire & Private Serengeti, Tanzania",
    description:
      "Skip long road transfers with light-aircraft bush hops into 5-star secluded tented camps and open-sided photographic safari vehicles.",
    priceUsd: 6900,
    days: "8 Days",
    daysNumber: 8,
    tier: "Luxury",
    category: "Wildlife Safari",
    styles: ["Couples", "Honeymoon", "Photography"],
    imageUrl:
      "https://images.unsplash.com/photo-1535338454770-8be927b5a00b?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "06",
    code: "/ 06",
    name: "6-Day Budget Group Camping Safari",
    location: "Tarangire, Lake Manyara, Serengeti & Ngorongoro",
    description:
      "Sleep beneath the African stars inside national park campsites across all four iconic Northern parks with a dedicated private chef.",
    priceUsd: 1463,
    days: "6 Days",
    daysNumber: 6,
    tier: "Budget Camping",
    category: "Wildlife Safari",
    styles: ["Group", "Photography"],
    imageUrl:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "07",
    code: "/ 07",
    name: "7-Day Wildlife & Maasai Culture Safari",
    location: "Lake Manyara, Serengeti & Ngorongoro Highlands",
    description:
      "Combine Big Five safaris with Mto wa Mbu farm-to-table tastings and an authentic Maasai boma immersion in the Ngorongoro Highlands.",
    priceUsd: 3950,
    days: "7 Days",
    daysNumber: 7,
    tier: "Standard Comfort",
    category: "Cultural Tour",
    styles: ["Family", "Couples", "Group"],
    imageUrl:
      "https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "08",
    code: "/ 08",
    name: "10-Day Complete Northern Circuit & Beach",
    location: "Tarangire, Manyara, Serengeti, Crater & Zanzibar",
    description:
      "Our flagship itinerary covering all four Northern Circuit parks followed by UNESCO Stone Town spice tours and Kendwa coral reefs.",
    priceUsd: 4273,
    days: "10 Days",
    daysNumber: 10,
    tier: "Standard Comfort",
    category: "Wildlife Safari",
    styles: ["Family", "Couples", "Group"],
    imageUrl:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "09",
    code: "/ 09",
    name: "9-Day Southern Circuit Untamed",
    location: "Nyerere (Selous) & Ruaha National Park, Tanzania",
    description:
      "Escape the crowds with Rufiji River boat safaris in Nyerere and fly-in predator tracking through rugged, baobab-dotted Ruaha.",
    priceUsd: 4374,
    days: "9 Days",
    daysNumber: 9,
    tier: "Luxury",
    category: "Wildlife Safari",
    styles: ["Couples", "Photography", "Group"],
    imageUrl:
      "https://images.unsplash.com/photo-1547721064-da6cfb341d50?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "10",
    code: "/ 10",
    name: "14-Day Ultimate Kili Climb & Safari",
    location: "Mount Kilimanjaro, Tarangire, Serengeti & Crater",
    description:
      "Summit Uhuru Peak (5,895m) via the scenic 7-day Machame Route, recover in Arusha, and celebrate on a 6-day Northern Circuit safari.",
    priceUsd: 4890,
    days: "14 Days",
    daysNumber: 14,
    tier: "Standard Comfort",
    category: "Wildlife Safari",
    styles: ["Couples", "Group", "Photography"],
    imageUrl:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=85",
  },
];

export const OFFERED_ACTIVITIES: OfferedActivity[] = [
  {
    id: "hot-air-balloon",
    title: "Serengeti Sunrise Hot Air Balloon & Bush Breakfast",
    price: 590,
    pricingType: "per_person",
    duration: "Half Day",
  },
  {
    id: "maasai-village",
    title: "Authentic Maasai Boma Cultural Visit",
    price: 65,
    pricingType: "per_person",
    duration: "2–3 Hours",
  },
  {
    id: "night-game-drive",
    title: "Tarangire / Lake Manyara Night Game Drive",
    price: 140,
    pricingType: "per_person",
    duration: "3 Hours",
  },
  {
    id: "walking-safari",
    title: "Armed Ranger Guided Bush Walking Safari",
    price: 95,
    pricingType: "per_person",
    duration: "Half Day",
  },
  {
    id: "private-4x4-upgrade",
    title: "Dedicated Private Pop-Up Roof 4x4 Land Cruiser",
    price: 350,
    pricingType: "flat",
    duration: "Full Trip",
  },
  {
    id: "zanzibar-spice-stone",
    title: "Stone Town & Zanzibar Spice Farm Private Tour",
    price: 180,
    pricingType: "flat",
    duration: "Full Day",
  },
];

export const ACCOMMODATION_TIERS = [
  "Budget Camping",
  "Standard Comfort",
  "Luxury Lodges & Tented Camps",
  "Ultra-Luxury Fly-In",
];
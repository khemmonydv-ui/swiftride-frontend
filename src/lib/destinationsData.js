// Demo data: later replace with GET /api/destinations from the Spring Boot API.
// Photos are in /public/images/destinations/

export const destinations = [
  {
    slug: "siem-reap",
    name: "Siem Reap",
    province: "Siem Reap Province",
    tagline: "Gateway to Angkor Wat",
    image: "/images/angkor-wat.jpg",
    description:
      "Home to the Angkor temple complex, a UNESCO World Heritage Site. The town has lively markets, great food and a relaxed night scene around Pub Street.",
    attractions: ["Angkor Wat", "Bayon Temple", "Ta Prohm", "Tonle Sap Lake", "Angkor Night Market"],
    bestTime: "November to March (cool and dry)",
    tips: [
      "Buy the Angkor pass at the official ticket office.",
      "Start temple visits at sunrise to avoid heat and crowds.",
      "Dress modestly: shoulders and knees covered at temples.",
    ],
    routes: [
      { from: "Phnom Penh", to: "Siem Reap", duration: "6 h", priceFrom: 10 },
      { from: "Battambang", to: "Siem Reap", duration: "3 h", priceFrom: 6 },
    ],
    popular: true,
  },
  {
    slug: "kampot",
    name: "Kampot",
    province: "Kampot Province",
    tagline: "Riverside charm and pepper farms",
    image: "/images/kampot.jpg",
    description:
      "A quiet riverside town known for pepper plantations, French colonial buildings and Bokor Mountain nearby.",
    attractions: ["Bokor National Park", "Kampot pepper farms", "Kampot River sunset cruise", "Phnom Chhngok Cave"],
    bestTime: "November to May",
    tips: ["Rent a bicycle or scooter to explore.", "Try fresh crab at nearby Kep."],
    routes: [{ from: "Phnom Penh", to: "Kampot", duration: "3.5 h", priceFrom: 7 }],
    popular: true,
  },
  {
    slug: "kep",
    name: "Kep",
    province: "Kep Province",
    tagline: "Seafood and sea breeze",
    image: "/images/kep.jpg",
    description: "A small coastal town famous for its crab market, seaside views and relaxed pace.",
    attractions: ["Kep Crab Market", "Kep National Park", "Rabbit Island"],
    bestTime: "November to April",
    tips: ["Eat at the crab market at lunchtime for the freshest catch.", "Take a boat to Rabbit Island."],
    routes: [{ from: "Phnom Penh", to: "Kep", duration: "4 h", priceFrom: 8 }],
  },
  {
    slug: "sihanoukville",
    name: "Sihanoukville",
    province: "Preah Sihanouk Province",
    tagline: "Gateway to the islands",
    image: "/images/sihanoukville.jpg",
    description:
      "Cambodia's main beach hub and the departure point for boats to Koh Rong and Koh Rong Samloem.",
    attractions: ["Otres Beach", "Koh Rong", "Koh Rong Samloem", "Ream National Park"],
    bestTime: "November to April",
    tips: ["Book ferries early on weekends and holidays.", "Pack light for island stays."],
    routes: [{ from: "Phnom Penh", to: "Sihanoukville", duration: "4.5 h", priceFrom: 8 }],
    popular: true,
  },
  {
    slug: "koh-rong",
    name: "Koh Rong",
    province: "Preah Sihanouk Province",
    tagline: "Island beaches and clear water",
    image: "/images/koh-rong.jpg",
    description:
      "Cambodia's best-known island, with white sand beaches, clear water and a relaxed backpacker atmosphere. It is reached by ferry from Sihanoukville.",
    attractions: ["Koh Touch village", "Long Set Beach", "Lonely Beach", "Snorkeling and island hopping"],
    bestTime: "November to April",
    tips: [
      "Take the bus to Sihanoukville, then a ferry to the island.",
      "Book ferries early on weekends and holidays.",
      "Bring cash, as ATMs on the island can be limited.",
    ],
    routes: [{ from: "Phnom Penh", to: "Sihanoukville", duration: "4.5 h", priceFrom: 8 }],
  },
  {
    slug: "battambang",
    name: "Battambang",
    province: "Battambang Province",
    tagline: "Art, colonial streets and bamboo train",
    image: "/images/battambong.jpg",
    description:
      "Cambodia's second city, with French-era architecture, a growing art scene and countryside day trips.",
    attractions: ["Bamboo Train", "Phnom Sampov bat caves", "Battambang Old Town", "Wat Banan"],
    bestTime: "November to February",
    tips: ["Visit the bat caves around sunset.", "Hire a tuk-tuk for the day to cover the countryside."],
    routes: [{ from: "Phnom Penh", to: "Battambang", duration: "5.5 h", priceFrom: 9 }],
  },
 
];

export const travelTips = [
  { title: "Carry small cash", text: "USD and Riel are both used. Keep small bills for tuk-tuks and markets." },
  { title: "Arrive early", text: "Be at the bus station 20-30 minutes before departure." },
  { title: "Dress for temples", text: "Cover shoulders and knees when visiting pagodas and temples." },
  { title: "Stay hydrated", text: "It is hot year round. Carry water and sun protection." },
  { title: "Book ahead on holidays", text: "Khmer New Year and Pchum Ben fill buses fast." },
  { title: "Keep your ticket handy", text: "Show your SwiftRide e-ticket or QR code when boarding." },
];

export function getDestination(slug) {
  return destinations.find((d) => d.slug === slug);
}
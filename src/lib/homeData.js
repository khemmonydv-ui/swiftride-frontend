import {
  Route,
  BadgePercent,
  ShieldCheck,
  Headphones,
  Users,
  Search,
  MousePointerClick,
  Ticket,
  Clock,
  Star,
} from "lucide-react";

// Folder inside /public where your photos are.
const IMG = "/images";

export const images = {
  kohRong: `${IMG}/koh-rong.jpg`,
  sea: `${IMG}/sea.jpg`,
  sea2: `${IMG}/sea2.jpg`,
};

export const features = [
  { icon: Route, title: "Popular Routes", text: "Trips across Cambodia you'll love." },
  { icon: BadgePercent, title: "Best Price Guarantee", text: "Clear, fair prices every time." },
  { icon: ShieldCheck, title: "Safe & Trusted Travel", text: "Your safety is our priority." },
  { icon: Headphones, title: "24/7 Support", text: "We're here for you anytime." },
];

// duration and price are sample values. Edit them to your real data.
// position controls which part of the photo stays visible.
export const routes = [
  { from: "Phnom Penh", to: "Siem Reap", note: "Angkor Wat gateway", duration: "6h", price: 12, image: `${IMG}/angkor-wat.jpg`, position: "object-center" },
  { from: "Phnom Penh", to: "Sihanoukville", note: "Beaches & islands", duration: "4h", price: 9, image: `${IMG}/sihanoukville.jpg`, position: "object-center" },
  { from: "Phnom Penh", to: "Kampot", note: "River town & pepper farms", duration: "3h", price: 8, image: `${IMG}/kampot.jpg`, position: "object-center" },
  { from: "Phnom Penh", to: "Battambang", note: "Culture & countryside", duration: "5h", price: 10, image: `${IMG}/battambong.jpg`, position: "object-[50%_20%]" },
];

export const guides = [
  { title: "Island Hopping from Sihanoukville", read: "5 min read", image: images.sea },
  { title: "Beach Day Packing Essentials", read: "3 min read", image: images.sea2 },
];

export const steps = [
  { icon: Search, title: "Search your trip", text: "Choose where you're leaving from, where you're going and the date." },
  { icon: MousePointerClick, title: "Pick your seat", text: "Compare times and prices, then select the seat you like." },
  { icon: Ticket, title: "Pay & travel", text: "Pay securely, get your e-ticket and board with confidence." },
];

export const benefits = [
  "Modern, air-conditioned buses",
  "Licensed and experienced drivers",
  "Clear prices with no hidden fees",
  "Easy changes and cancellations",
];

export const testimonials = [
  { name: "Sokha Chan", role: "Traveler from Phnom Penh", quote: "Booking took two minutes and the bus left right on time. The seats were really comfortable." },
  { name: "Dara Kim", role: "Student", quote: "I use SwiftRide every holiday to go home. Prices are clear and I always get my ticket on my phone." },
  { name: "Malis Ouk", role: "Tourist", quote: "Easy to find a trip to Siem Reap, and the support team answered all my questions quickly." },
];

export const stats = [
  { icon: Route, value: "20+", label: "Routes" },
  { icon: Users, value: "50K+", label: "Happy Travelers" },
  { icon: Star, value: "4.8", label: "Average Rating" },
  { icon: Clock, value: "24/7", label: "Support" },
];
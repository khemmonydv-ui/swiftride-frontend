import {
  Route,
  BadgePercent,
  ShieldCheck,
  Headphones,
  Zap,
  Armchair,
  Moon,
  Plane,
  Users,
  Heart,
  Search,
  MousePointerClick,
  Ticket,
  Clock,
  Star,
} from "lucide-react";

export const features = [
  { icon: Route, title: "Popular Routes", text: "Trips across Cambodia you'll love." },
  { icon: BadgePercent, title: "Best Price Guarantee", text: "Clear, fair prices every time." },
  { icon: ShieldCheck, title: "Safe & Trusted Travel", text: "Your safety is our priority." },
  { icon: Headphones, title: "24/7 Support", text: "We're here for you anytime." },
];

export const routes = [
  { from: "Phnom Penh", to: "Siem Reap", note: "Angkor Wat gateway", price: 12, rating: 4.9, image: "/images/routes/siem-reap.svg" },
  { from: "Phnom Penh", to: "Sihanoukville", note: "Beaches & islands", price: 9, rating: 4.8, image: "/images/routes/sihanoukville.svg" },
  { from: "Phnom Penh", to: "Kampot", note: "River town & pepper farms", price: 8, rating: 4.7, image: "/images/routes/kampot.svg" },
  { from: "Phnom Penh", to: "Battambang", note: "Culture & countryside", price: 10, rating: 4.6, image: "/images/routes/battambang.svg" },
];

export const categories = [
  { icon: Zap, label: "Express" },
  { icon: Armchair, label: "Comfort" },
  { icon: Moon, label: "Night Bus" },
  { icon: Plane, label: "Airport" },
  { icon: Users, label: "Group" },
  { icon: Heart, label: "Family" },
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
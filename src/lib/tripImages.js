// Place name (as used in the trips data) -> image in /public/images
// If a file name or extension differs on your computer, change it here.
export const placeImages = {
  Kampot: "/images/kampot.jpg",
  Sihanoukville: "/images/sihanoukville.jpg",
  "Siem Reap": "/images/angkor-wat.jpg",
  Battambang: "/images/battambong.jpg", // your file is spelled "battambong"
  "Koh Rong": "/images/koh-rong.jpg",
};

// Places shown in the "Popular destinations" row
export const destinationList = [
  { name: "Siem Reap", note: "Angkor Wat" },
  { name: "Sihanoukville", note: "Beaches & islands" },
  { name: "Kampot", note: "River town" },
  { name: "Battambang", note: "Culture & countryside" },
  { name: "Koh Rong", note: "Island escape" },
];

export function getPlaceImage(name) {
  return placeImages[name] ?? null;
}

// Prefer the destination photo. If it has none (for example Phnom Penh),
// use the origin photo. Returns null when neither has one.
export function getTripImage(trip) {
  const fromDestination = getPlaceImage(trip.destination);
  if (fromDestination) return { src: fromDestination, place: trip.destination };

  const fromOrigin = getPlaceImage(trip.origin);
  if (fromOrigin) return { src: fromOrigin, place: trip.origin };

  return null;
}
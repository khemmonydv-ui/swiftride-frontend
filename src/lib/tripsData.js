export const busTypes = ["VIP Bus", "Luxury Bus", "Standard Bus"];

export const demoTrips = [
  { id: 1, busType: "VIP Bus", origin: "Phnom Penh", destination: "Siem Reap", departureTime: "07:30", arrivalTime: "13:30", duration: "6h 00m", price: 15, availableSeats: 12, amenities: ["wifi", "ac", "usb", "water"] },
  { id: 2, busType: "Luxury Bus", origin: "Phnom Penh", destination: "Siem Reap", departureTime: "09:00", arrivalTime: "15:00", duration: "6h 00m", price: 18, availableSeats: 4, amenities: ["wifi", "ac", "usb"] },
  { id: 3, busType: "Standard Bus", origin: "Phnom Penh", destination: "Siem Reap", departureTime: "13:00", arrivalTime: "19:30", duration: "6h 30m", price: 12, availableSeats: 15, amenities: ["ac"] },
  { id: 4, busType: "Standard Bus", origin: "Phnom Penh", destination: "Sihanoukville", departureTime: "07:00", arrivalTime: "11:30", duration: "4h 30m", price: 9, availableSeats: 20, amenities: ["ac", "usb"] },
  { id: 5, busType: "VIP Bus", origin: "Phnom Penh", destination: "Sihanoukville", departureTime: "10:00", arrivalTime: "14:00", duration: "4h 00m", price: 13, availableSeats: 3, amenities: ["wifi", "ac", "usb", "water"] },
  { id: 6, busType: "Luxury Bus", origin: "Phnom Penh", destination: "Sihanoukville", departureTime: "18:00", arrivalTime: "22:00", duration: "4h 00m", price: 11, availableSeats: 9, amenities: ["wifi", "ac", "usb"] },
  { id: 7, busType: "Standard Bus", origin: "Phnom Penh", destination: "Kampot", departureTime: "08:00", arrivalTime: "11:30", duration: "3h 30m", price: 8, availableSeats: 14, amenities: ["ac"] },
  { id: 8, busType: "Luxury Bus", origin: "Phnom Penh", destination: "Kampot", departureTime: "14:00", arrivalTime: "17:30", duration: "3h 30m", price: 10, availableSeats: 10, amenities: ["wifi", "ac", "usb"] },
  { id: 9, busType: "Standard Bus", origin: "Phnom Penh", destination: "Battambang", departureTime: "07:30", arrivalTime: "12:30", duration: "5h 00m", price: 10, availableSeats: 16, amenities: ["ac"] },
  { id: 10, busType: "VIP Bus", origin: "Siem Reap", destination: "Phnom Penh", departureTime: "08:00", arrivalTime: "14:00", duration: "6h 00m", price: 15, availableSeats: 11, amenities: ["wifi", "ac", "usb", "water"] },
  { id: 11, busType: "Standard Bus", origin: "Siem Reap", destination: "Phnom Penh", departureTime: "14:00", arrivalTime: "20:00", duration: "6h 00m", price: 12, availableSeats: 18, amenities: ["ac"] },
  { id: 12, busType: "Luxury Bus", origin: "Phnom Penh", destination: "Koh Rong", departureTime: "07:00", arrivalTime: "13:30", duration: "6h 30m", price: 22, availableSeats: 10, amenities: ["wifi", "ac", "usb"] },
  { id: 13, busType: "VIP Bus", origin: "Phnom Penh", destination: "Koh Rong", departureTime: "08:30", arrivalTime: "14:30", duration: "6h 00m", price: 26, availableSeats: 7, amenities: ["wifi", "ac", "usb", "water"] },
];

export function getTripById(id) {
  return demoTrips.find((t) => String(t.id) === String(id)) ?? null;
}
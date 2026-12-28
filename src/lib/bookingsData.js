// Demo data: later replace with the Spring Boot API:
//   GET   /api/bookings              (current user's bookings)
//   GET   /api/bookings/{id}
//   PATCH /api/bookings/{id}/cancel

export const bookings = [
  {
    id: "1",
    reference: "SR-270115-001",
    status: "upcoming",
    from: "Phnom Penh",
    to: "Siem Reap",
    date: "2027-01-15",
    departureTime: "08:00",
    arrivalTime: "14:00",
    duration: "6 h",
    busName: "SwiftRide Express",
    busType: "VIP Limousine",
    pickup: "SwiftRide Station, Phnom Penh",
    dropoff: "Siem Reap Bus Terminal",
    seats: ["A3", "A4"],
    pricePerSeat: 10,
    paymentMethod: "Credit / Debit Card",
    bookedOn: "2026-12-10",
    passenger: { name: "Sokha Chan", email: "sokha@example.com", phone: "+855 12 345 678" },
  },
  {
    id: "2",
    reference: "SR-270201-002",
    status: "upcoming",
    from: "Phnom Penh",
    to: "Kampot",
    date: "2027-02-01",
    departureTime: "09:30",
    arrivalTime: "13:00",
    duration: "3.5 h",
    busName: "SwiftRide Coast",
    busType: "Standard",
    pickup: "SwiftRide Station, Phnom Penh",
    dropoff: "Kampot Bus Stop",
    seats: ["B2"],
    pricePerSeat: 7,
    paymentMethod: "Bank Transfer",
    bookedOn: "2026-12-12",
    passenger: { name: "Sokha Chan", email: "sokha@example.com", phone: "+855 12 345 678" },
  },
  {
    id: "3",
    reference: "SR-261105-003",
    status: "completed",
    from: "Phnom Penh",
    to: "Sihanoukville",
    date: "2026-11-05",
    departureTime: "07:30",
    arrivalTime: "12:00",
    duration: "4.5 h",
    busName: "SwiftRide Coast",
    busType: "VIP Limousine",
    pickup: "SwiftRide Station, Phnom Penh",
    dropoff: "Sihanoukville Bus Station",
    seats: ["C1", "C2"],
    pricePerSeat: 8,
    paymentMethod: "Credit / Debit Card",
    bookedOn: "2026-10-28",
    passenger: { name: "Sokha Chan", email: "sokha@example.com", phone: "+855 12 345 678" },
  },
  {
    id: "4",
    reference: "SR-261020-004",
    status: "cancelled",
    from: "Siem Reap",
    to: "Phnom Penh",
    date: "2026-10-20",
    departureTime: "13:00",
    arrivalTime: "19:00",
    duration: "6 h",
    busName: "SwiftRide Express",
    busType: "Standard",
    pickup: "Siem Reap Bus Terminal",
    dropoff: "SwiftRide Station, Phnom Penh",
    seats: ["D5"],
    pricePerSeat: 10,
    paymentMethod: "Credit / Debit Card",
    bookedOn: "2026-10-10",
    cancelledOn: "2026-10-15",
    passenger: { name: "Sokha Chan", email: "sokha@example.com", phone: "+855 12 345 678" },
  },
];

export function getBookingById(id) {
  return bookings.find((b) => b.id === id);
}

export function getTotal(booking) {
  return booking.seats.length * booking.pricePerSeat;
}

// Demo cancellation rules (replace with your real policy)
export const cancellationPolicy = [
  { rule: "24 hours or more before departure", refund: "100% refund" },
  { rule: "12 to 24 hours before departure", refund: "50% refund" },
  { rule: "Less than 12 hours before departure", refund: "No refund" },
];

// Uses the current time, so call it from an event handler, not during render
export function getRefundInfo(booking, now = new Date()) {
  const departure = new Date(`${booking.date}T${booking.departureTime}:00+07:00`);
  const hours = (departure.getTime() - now.getTime()) / 36e5;
  const total = getTotal(booking);

  if (hours >= 24) return { percent: 100, amount: total, label: "Full refund" };
  if (hours >= 12) return { percent: 50, amount: total / 2, label: "50% refund" };
  return { percent: 0, amount: 0, label: "No refund" };
}

export function formatDate(dateString) {
  return new Date(`${dateString}T00:00:00Z`).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
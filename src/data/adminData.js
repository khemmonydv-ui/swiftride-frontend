// ============================================================
// STATIC (fake) DATA for the admin pages.
// The field names follow the team ERD (bus_number -> busNumber ...),
// so later the backend can send the SAME shape and nothing changes.
//
// Later: delete this file and load the data with fetch() from the API.
// ============================================================

// Cities used in the Routes form
// All 25 provinces of Cambodia (used in the Routes form), A to Z.
// "Sihanoukville" is the name travellers use for Preah Sihanouk province.
export const cambodiaCities = [
  "Banteay Meanchey", "Battambang", "Kampong Cham", "Kampong Chhnang", "Kampong Speu",
  "Kampong Thom", "Kampot", "Kandal", "Kep", "Koh Kong",
  "Mondulkiri", "Oddar Meanchey", "Pailin", "Phnom Penh",
  "Preah Vihear", "Prey Veng", "Pursat", "Ratanakiri", "Siem Reap",
  "Sihanoukville", "Stung Treng", "Svay Rieng", "Takeo", "Tboung Khmum",
];

// ---------- table: buses ----------
export const buses = [
  { id: 1, busNumber: "BUS-101", plateNumber: "2AB-1234", busType: "VIP", totalSeats: 32, status: "Active", createAt: "2026-11-02" },
  { id: 2, busNumber: "BUS-102", plateNumber: "2AB-5678", busType: "Standard", totalSeats: 45, status: "Active", createAt: "2026-11-02" },
  { id: 3, busNumber: "BUS-103", plateNumber: "2CD-4321", busType: "Sleeper", totalSeats: 24, status: "Maintenance", createAt: "2026-11-10" },
  { id: 4, busNumber: "BUS-104", plateNumber: "2CD-8765", busType: "Minivan", totalSeats: 15, status: "Inactive", createAt: "2026-11-15" },
  { id: 5, busNumber: "BUS-105", plateNumber: "3EF-2468", busType: "VIP", totalSeats: 34, status: "Active", createAt: "2026-12-01" },
];

// ---------- table: routes (estimatedDuration is in minutes) ----------
export const routes = [
  { id: 1, origin: "Phnom Penh", destination: "Siem Reap", distanceKm: 314, estimatedDuration: 360, status: "Active", createAt: "2026-11-01" },
  { id: 2, origin: "Siem Reap", destination: "Phnom Penh", distanceKm: 314, estimatedDuration: 360, status: "Active", createAt: "2026-11-01" },
  { id: 3, origin: "Phnom Penh", destination: "Sihanoukville", distanceKm: 230, estimatedDuration: 270, status: "Active", createAt: "2026-11-01" },
  { id: 4, origin: "Phnom Penh", destination: "Kampot", distanceKm: 148, estimatedDuration: 180, status: "Active", createAt: "2026-11-03" },
  { id: 5, origin: "Phnom Penh", destination: "Battambang", distanceKm: 293, estimatedDuration: 330, status: "Active", createAt: "2026-11-03" },
  { id: 6, origin: "Phnom Penh", destination: "Kampong Cham", distanceKm: 120, estimatedDuration: 150, status: "Active", createAt: "2026-11-05" },
  { id: 7, origin: "Siem Reap", destination: "Battambang", distanceKm: 170, estimatedDuration: 180, status: "Active", createAt: "2026-11-05" },
  { id: 8, origin: "Phnom Penh", destination: "Kratie", distanceKm: 345, estimatedDuration: 390, status: "Inactive", createAt: "2026-11-08" },
];

// ---------- table: users (role CUSTOMER = Customers page) ----------
export const customers = [
  { id: 101, fullName: "Sokha Chan", email: "sokha.chan@example.com", phone: "+855 12 345 678", role: "CUSTOMER", createAt: "2026-11-12" },
  { id: 102, fullName: "Dara Sok", email: "dara.sok@example.com", phone: "+855 96 222 333", role: "CUSTOMER", createAt: "2026-11-14" },
  { id: 103, fullName: "Vanna Kim", email: "vanna.kim@example.com", phone: "+855 77 456 789", role: "CUSTOMER", createAt: "2026-11-20" },
  { id: 104, fullName: "Srey Neang Lim", email: "sreyneang.lim@example.com", phone: "+855 10 987 654", role: "CUSTOMER", createAt: "2026-11-25" },
  { id: 105, fullName: "Rithy Heng", email: "rithy.heng@example.com", phone: "+855 15 111 222", role: "CUSTOMER", createAt: "2026-12-02" },
  { id: 106, fullName: "Chenda Pich", email: "chenda.pich@example.com", phone: "+855 69 333 444", role: "CUSTOMER", createAt: "2026-12-06" },
];

// ---------- table: users (role ADMIN / STAFF = Staff page) ----------
export const staff = [
  { id: 1, fullName: "Alex Chen", email: "admin@swiftride.com", phone: "+855 12 000 111", role: "ADMIN", createAt: "2026-10-01" },
  { id: 2, fullName: "Sophea Chhun", email: "sophea.chhun@swiftride.com", phone: "+855 12 000 222", role: "STAFF", createAt: "2026-10-05" },
  { id: 3, fullName: "Kosal Sam", email: "kosal.sam@swiftride.com", phone: "+855 12 000 333", role: "STAFF", createAt: "2026-10-12" },
];

// ---------- table: schedules ----------
export const schedules = [
  { id: 1, routeId: 1, busId: 1, departureTime: "2026-12-29T07:00", arriveTime: "2026-12-29T13:00", price: 12, status: "Scheduled", createAt: "2026-12-20" },
  { id: 2, routeId: 3, busId: 2, departureTime: "2026-12-29T08:30", arriveTime: "2026-12-29T13:00", price: 9, status: "Scheduled", createAt: "2026-12-20" },
  { id: 3, routeId: 4, busId: 5, departureTime: "2026-12-29T13:00", arriveTime: "2026-12-29T16:00", price: 7, status: "Scheduled", createAt: "2026-12-21" },
  { id: 4, routeId: 5, busId: 1, departureTime: "2026-12-30T06:30", arriveTime: "2026-12-30T12:00", price: 10, status: "Scheduled", createAt: "2026-12-21" },
  { id: 5, routeId: 2, busId: 2, departureTime: "2026-12-28T07:30", arriveTime: "2026-12-28T13:30", price: 12, status: "Departed", createAt: "2026-12-18" },
  { id: 6, routeId: 6, busId: 5, departureTime: "2026-12-27T09:00", arriveTime: "2026-12-27T11:30", price: 5, status: "Completed", createAt: "2026-12-17" },
];

// ---------- tables: bookings + booking_seats ----------
// "seats" = the seat numbers (the rows of booking_seats), joined as one text.
export const bookings = [
  { id: 1, userId: 101, scheduleId: 1, bookingDate: "2026-12-26", seats: "A1, A2", totalPrice: 24, status: "Confirmed", createAt: "2026-12-26" },
  { id: 2, userId: 102, scheduleId: 2, bookingDate: "2026-12-27", seats: "B3", totalPrice: 9, status: "Checked in", createAt: "2026-12-27" },
  { id: 3, userId: 103, scheduleId: 3, bookingDate: "2026-12-27", seats: "C1, C2, C3", totalPrice: 21, status: "Pending", createAt: "2026-12-27" },
  { id: 4, userId: 104, scheduleId: 4, bookingDate: "2026-12-28", seats: "A4", totalPrice: 10, status: "Confirmed", createAt: "2026-12-28" },
  { id: 5, userId: 105, scheduleId: 1, bookingDate: "2026-12-28", seats: "A5", totalPrice: 12, status: "Cancelled", createAt: "2026-12-28" },
];

// ---------- small helpers (look up a name from an id) ----------
export const routeName = (id) => {
  const route = routes.find((item) => item.id === id);
  return route ? `${route.origin} → ${route.destination}` : "-";
};
export const busById = (id) => buses.find((item) => item.id === id);
export const scheduleById = (id) => schedules.find((item) => item.id === id);
export const customerName = (id) => customers.find((item) => item.id === id)?.fullName ?? "-";

// ---------- small helpers (how to show things) ----------
export const formatDateTime = (value) => (value ? String(value).replace("T", " ").slice(0, 16) : "-"); // 2026-12-29 07:00
export const formatMoney = (value) => `$${Number(value).toFixed(2)}`;                                  // $12.00
export const formatDuration = (minutes) => `${Math.floor(minutes / 60)}h ${String(minutes % 60).padStart(2, "0")}m`; // 6h 00m
export const bookingCode = (id) => `SR-${String(id).padStart(5, "0")}`;                                // SR-00001
export const seatList = (text) => text.split(",").map((seat) => seat.trim().toUpperCase()).filter(Boolean);
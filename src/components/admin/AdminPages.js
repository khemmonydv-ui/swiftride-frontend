"use client";

import ResourceManager from "./ResourceManager";
import StatusBadge from "./StatusBadge";
import {
  buses, routes, schedules, bookings, customers, staff, cambodiaCities,
  routeName, busById, scheduleById, customerName,
  formatDateTime, formatMoney, formatDuration, bookingCode, seatList,
} from "../../data/adminData";

// ------------------------------------------------------------------
// Every admin page is described here by a "config":
//   columns  = what the table shows
//   fields   = the boxes of the Add / Edit form
//   details  = what the big View window shows
// ResourceManager.js does all the work with it.
// ------------------------------------------------------------------

const bold = (text) => <span className="font-bold text-brand-navy">{text}</span>;
const roleLabel = { ADMIN: "Admin", STAFF: "Staff", CUSTOMER: "Customer" };

// ======================= BUSES (table: buses) =======================
const busesConfig = {
  title: "Buses",
  singular: "bus",
  description: "Manage your fleet",
  searchPlaceholder: "Search buses...",
  initialRows: buses,
  searchText: (r) => `${r.busNumber} ${r.plateNumber} ${r.busType} ${r.status}`,
  deleteLabel: (r) => r.busNumber,
  unique: ["busNumber", "plateNumber"],
  columns: [
    { label: "Bus no.", render: (r) => bold(r.busNumber) },
    { label: "Plate", render: (r) => r.plateNumber },
    { label: "Type", render: (r) => r.busType },
    { label: "Seats", render: (r) => r.totalSeats },
    { label: "Status", render: (r) => <StatusBadge status={r.status} /> },
  ],
  fields: [
    { name: "busNumber", label: "Bus number", placeholder: "BUS-106" },
    { name: "plateNumber", label: "Plate number", placeholder: "2AB-1234" },
    { name: "busType", label: "Bus type", type: "select", options: ["Standard", "VIP", "Sleeper", "Minivan"], defaultValue: "Standard" },
    { name: "totalSeats", label: "Total seats", type: "number", min: 1, max: 100 },
    { name: "status", label: "Status", type: "select", options: ["Active", "Maintenance", "Inactive"], defaultValue: "Active" },
  ],
  details: (r) => [
    { label: "Bus number", value: r.busNumber },
    { label: "Plate number", value: r.plateNumber },
    { label: "Bus type", value: r.busType },
    { label: "Total seats", value: r.totalSeats },
    { label: "Status", value: <StatusBadge status={r.status} /> },
    { label: "Created at", value: r.createAt },
  ],
};

// ======================= ROUTES (table: routes) =======================
const routesConfig = {
  title: "Routes",
  singular: "route",
  description: "Manage routes between cities in Cambodia",
  searchPlaceholder: "Search routes...",
  initialRows: routes,
  searchText: (r) => `${r.origin} ${r.destination} ${r.status}`,
  deleteLabel: (r) => `${r.origin} → ${r.destination}`,
  columns: [
    { label: "Route", render: (r) => bold(`${r.origin} → ${r.destination}`) },
    { label: "Distance", render: (r) => `${r.distanceKm} km` },
    { label: "Duration", render: (r) => formatDuration(r.estimatedDuration) },
    { label: "Status", render: (r) => <StatusBadge status={r.status} /> },
  ],
  fields: [
    { name: "origin", label: "Origin (from)", type: "select", options: cambodiaCities },
    { name: "destination", label: "Destination (to)", type: "select", options: cambodiaCities },
    { name: "distanceKm", label: "Distance (km)", type: "number", min: 1 },
    { name: "estimatedDuration", label: "Estimated duration (minutes)", type: "number", min: 1, hint: "Example: 360 = 6h 00m" },
    { name: "status", label: "Status", type: "select", options: ["Active", "Inactive"], defaultValue: "Active" },
  ],
  validate: (v, rows, editingId) => {
    if (v.origin === v.destination) return "Origin and destination must be different.";
    const same = rows.some((r) => r.id !== editingId && r.origin === v.origin && r.destination === v.destination);
    return same ? "This route already exists." : "";
  },
  details: (r) => [
    { label: "Origin", value: r.origin },
    { label: "Destination", value: r.destination },
    { label: "Distance", value: `${r.distanceKm} km` },
    { label: "Estimated duration", value: formatDuration(r.estimatedDuration) },
    { label: "Status", value: <StatusBadge status={r.status} /> },
    { label: "Created at", value: r.createAt },
  ],
};

// ======================= SCHEDULES (table: schedules) =======================
const schedulesConfig = {
  title: "Schedules",
  singular: "schedule",
  description: "Plan trips: which bus drives which route, and when",
  searchPlaceholder: "Search schedules...",
  initialRows: schedules,
  searchText: (r) => `${routeName(r.routeId)} ${busById(r.busId)?.busNumber} ${r.status}`,
  deleteLabel: (r) => `${routeName(r.routeId)} (${formatDateTime(r.departureTime)})`,
  columns: [
    { label: "Route", render: (r) => bold(routeName(r.routeId)) },
    { label: "Bus", render: (r) => busById(r.busId)?.busNumber },
    { label: "Departure", render: (r) => formatDateTime(r.departureTime) },
    { label: "Arrival", render: (r) => formatDateTime(r.arriveTime) },
    { label: "Price", render: (r) => formatMoney(r.price) },
    { label: "Status", render: (r) => <StatusBadge status={r.status} /> },
  ],
  fields: [
    { name: "routeId", label: "Route", type: "select", wide: true, options: routes.map((r) => ({ value: r.id, label: `${r.origin} → ${r.destination}` })) },
    { name: "busId", label: "Bus", type: "select", options: buses.map((b) => ({ value: b.id, label: `${b.busNumber} · ${b.busType} · ${b.totalSeats} seats` })) },
    { name: "price", label: "Price per seat ($)", type: "number", min: 0, step: "0.5" },
    { name: "departureTime", label: "Departure time", type: "datetime-local" },
    { name: "arriveTime", label: "Arrival time", type: "datetime-local" },
    { name: "status", label: "Status", type: "select", options: ["Scheduled", "Departed", "Completed", "Cancelled"], defaultValue: "Scheduled" },
  ],
  validate: (v) => (v.arriveTime <= v.departureTime ? "Arrival time must be after departure time." : ""),
  details: (r) => [
    { label: "Route", value: routeName(r.routeId) },
    { label: "Bus", value: busById(r.busId)?.busNumber },
    { label: "Departure time", value: formatDateTime(r.departureTime) },
    { label: "Arrival time", value: formatDateTime(r.arriveTime) },
    { label: "Price per seat", value: formatMoney(r.price) },
    { label: "Status", value: <StatusBadge status={r.status} /> },
    { label: "Created at", value: r.createAt },
  ],
};

// ======================= BOOKINGS (tables: bookings + booking_seats) =======================
const bookingsConfig = {
  title: "Bookings",
  singular: "booking",
  description: "All customer bookings and their seats",
  searchPlaceholder: "Search bookings...",
  initialRows: bookings,
  searchText: (r) => `${bookingCode(r.id)} ${customerName(r.userId)} ${routeName(scheduleById(r.scheduleId)?.routeId)} ${r.seats} ${r.status}`,
  deleteLabel: (r) => bookingCode(r.id),
  columns: [
    {
      label: "Booking",
      render: (r) => (
        <div>
          {bold(`#${bookingCode(r.id)}`)}
          <p className="text-xs text-text-secondary">{routeName(scheduleById(r.scheduleId)?.routeId)}</p>
        </div>
      ),
    },
    { label: "Passenger", render: (r) => customerName(r.userId) },
    { label: "Departure", render: (r) => formatDateTime(scheduleById(r.scheduleId)?.departureTime) },
    { label: "Seats", render: (r) => r.seats },
    { label: "Total", render: (r) => formatMoney(r.totalPrice) },
    { label: "Status", render: (r) => <StatusBadge status={r.status} /> },
  ],
  fields: [
    { name: "userId", label: "Customer", type: "select", wide: true, options: customers.map((c) => ({ value: c.id, label: `${c.fullName} (${c.phone})` })) },
    {
      name: "scheduleId", label: "Schedule", type: "select", wide: true,
      options: schedules.map((s) => ({ value: s.id, label: `${routeName(s.routeId)} · ${formatDateTime(s.departureTime)} · ${formatMoney(s.price)}` })),
    },
    { name: "seats", label: "Seat numbers", placeholder: "A1, A2", hint: "Separate the seats with commas." },
    { name: "bookingDate", label: "Booking date", type: "date", defaultValue: "today" },
    { name: "status", label: "Status", type: "select", options: ["Confirmed", "Pending", "Checked in", "Cancelled"], defaultValue: "Confirmed" },
  ],
  formNote: "Total price = price per seat × number of seats. It is calculated for you.",
  validate: (v, rows, editingId) => {
    const seats = seatList(v.seats);
    if (seats.length === 0) return "Please enter at least one seat number.";
    if (new Set(seats).size !== seats.length) return "The same seat is written twice.";

    const schedule = scheduleById(v.scheduleId);
    const bus = busById(schedule.busId);
    if (seats.length > bus.totalSeats) return `${bus.busNumber} has only ${bus.totalSeats} seats.`;

    if (v.status !== "Cancelled") {
      const taken = rows
        .filter((r) => r.id !== editingId && r.scheduleId === v.scheduleId && r.status !== "Cancelled")
        .flatMap((r) => seatList(r.seats));
      const clash = seats.find((seat) => taken.includes(seat));
      if (clash) return `Seat ${clash} is already booked on this schedule.`;
    }
    return "";
  },
  // before saving: tidy the seats and calculate the total price
  build: (v) => {
    const seats = seatList(v.seats);
    return { ...v, seats: seats.join(", "), totalPrice: scheduleById(v.scheduleId).price * seats.length };
  },
  details: (r) => {
    const schedule = scheduleById(r.scheduleId);
    return [
      { label: "Booking code", value: bookingCode(r.id) },
      { label: "Passenger", value: customerName(r.userId) },
      { label: "Route", value: routeName(schedule?.routeId) },
      { label: "Bus", value: busById(schedule?.busId)?.busNumber },
      { label: "Departure", value: formatDateTime(schedule?.departureTime) },
      { label: "Seats", value: r.seats },
      { label: "Total price", value: formatMoney(r.totalPrice) },
      { label: "Status", value: <StatusBadge status={r.status} /> },
      { label: "Booking date", value: r.bookingDate },
    ];
  },
};

// ======================= CUSTOMERS (table: users, role CUSTOMER) =======================
const customersConfig = {
  title: "Customers",
  singular: "customer",
  description: "People who book trips",
  searchPlaceholder: "Search customers...",
  initialRows: customers,
  searchText: (r) => `${r.fullName} ${r.email} ${r.phone}`,
  deleteLabel: (r) => r.fullName,
  unique: ["email"],
  columns: [
    { label: "Name", render: (r) => bold(r.fullName) },
    { label: "Email", render: (r) => r.email },
    { label: "Phone", render: (r) => r.phone },
    { label: "Bookings", render: (r) => bookings.filter((b) => b.userId === r.id).length },
    { label: "Joined", render: (r) => r.createAt },
  ],
  fields: [
    { name: "fullName", label: "Full name", placeholder: "Sokha Chan" },
    { name: "email", label: "Email", type: "email", placeholder: "name@example.com" },
    { name: "phone", label: "Phone", type: "tel", placeholder: "+855 12 345 678" },
    { name: "password", label: "Password", type: "password", addOnly: true, minLength: 8, hint: "At least 8 characters." },
  ],
  build: (v) => ({ ...v, role: "CUSTOMER" }),
  details: (r) => [
    { label: "Full name", value: r.fullName },
    { label: "Email", value: r.email },
    { label: "Phone", value: r.phone },
    { label: "Role", value: roleLabel[r.role] },
    { label: "Bookings", value: bookings.filter((b) => b.userId === r.id).length },
    { label: "Joined", value: r.createAt },
  ],
};

// ======================= STAFF (table: users, role ADMIN / STAFF) =======================
const staffConfig = {
  title: "Staff",
  singular: "staff member",
  description: "Admins and staff who work in this dashboard",
  searchPlaceholder: "Search staff...",
  initialRows: staff,
  searchText: (r) => `${r.fullName} ${r.email} ${r.phone} ${r.role}`,
  deleteLabel: (r) => r.fullName,
  unique: ["email"],
  columns: [
    { label: "Name", render: (r) => bold(r.fullName) },
    { label: "Email", render: (r) => r.email },
    { label: "Phone", render: (r) => r.phone },
    { label: "Role", render: (r) => roleLabel[r.role] },
    { label: "Joined", render: (r) => r.createAt },
  ],
  fields: [
    { name: "fullName", label: "Full name", placeholder: "Sophea Chhun" },
    { name: "email", label: "Email", type: "email", placeholder: "name@swiftride.com" },
    { name: "phone", label: "Phone", type: "tel", placeholder: "+855 12 000 222" },
    { name: "role", label: "Role", type: "select", options: [{ value: "ADMIN", label: "Admin" }, { value: "STAFF", label: "Staff" }], defaultValue: "STAFF" },
    { name: "password", label: "Password", type: "password", addOnly: true, minLength: 8, hint: "At least 8 characters." },
  ],
  details: (r) => [
    { label: "Full name", value: r.fullName },
    { label: "Email", value: r.email },
    { label: "Phone", value: r.phone },
    { label: "Role", value: roleLabel[r.role] },
    { label: "Joined", value: r.createAt },
  ],
};

// One small component per page. The page.js files use these.
export const BusesPage = () => <ResourceManager config={busesConfig} />;
export const RoutesPage = () => <ResourceManager config={routesConfig} />;
export const SchedulesPage = () => <ResourceManager config={schedulesConfig} />;
export const BookingsPage = () => <ResourceManager config={bookingsConfig} />;
export const CustomersPage = () => <ResourceManager config={customersConfig} />;
export const StaffPage = () => <ResourceManager config={staffConfig} />;
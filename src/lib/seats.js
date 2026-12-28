export const SEAT_ROWS = 10;
export const SEAT_LETTERS = ["A", "B", "C", "D"]; // A B | aisle | C D

export function getAllSeatIds() {
  const ids = [];
  for (let row = 1; row <= SEAT_ROWS; row++) {
    SEAT_LETTERS.forEach((letter) => ids.push(`${row}${letter}`));
  }
  return ids;
}

// Demo only: picks the same "already booked" seats every time for a trip,
// so the server and the browser always agree. Replace with backend data later.
export function getBookedSeats(trip) {
  const all = getAllSeatIds();
  const bookedCount = Math.max(0, all.length - trip.availableSeats);

  let seed = Number(trip.id) * 9301 + 49297;
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };

  const shuffled = [...all];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, bookedCount);
}

// Reads "1A,1B" from the URL and checks every seat is real and still free
export function parseSeats(value, trip) {
  const all = new Set(getAllSeatIds());
  const booked = new Set(getBookedSeats(trip));
  const seats = [
    ...new Set(
      String(value || "")
        .split(",")
        .map((s) => s.trim().toUpperCase())
        .filter(Boolean)
    ),
  ];
  const valid =
    seats.length > 0 && seats.every((s) => all.has(s) && !booked.has(s));
  return { seats, valid };
}
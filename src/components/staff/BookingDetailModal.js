// "use client";

// import { X } from "lucide-react";

// const statuses = ["Pending", "Confirmed", "Checked in"];

// export default function BookingDetailModal({ booking, onClose, onStatusChange }) {
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
//       <div className="w-full max-w-md space-y-5 rounded-2xl bg-white p-6 shadow-xl">
//         <div className="flex items-center justify-between">
//           <h2 className="font-heading text-xl font-bold">Booking {booking.id}</h2>
//           <button onClick={onClose}>
//             <X className="h-5 w-5 text-text-secondary" />
//           </button>
//         </div>

//         <div className="space-y-3 rounded-xl bg-surface p-4">
//           <Row label="Passenger" value={booking.passenger} />
//           <Row label="Route" value={booking.route} />
//           <Row label="Time" value={booking.time} />
//           <Row label="Status" value={booking.status} />
//         </div>

//         <div>
//           <p className="mb-2 text-sm font-medium">Change status</p>
//           <div className="flex flex-wrap gap-2">
//             {statuses.map((s) => (
//               <button
//                 key={s}
//                 onClick={() => onStatusChange(booking.id, s)}
//                 className={`rounded-full px-4 py-2 text-sm font-semibold ${
//                   booking.status === s
//                     ? "bg-brand-primary text-white"
//                     : "bg-surface text-text-secondary hover:bg-border"
//                 }`}
//               >
//                 {s}
//               </button>
//             ))}
//           </div>
//         </div>

//         <div className="flex justify-end pt-2">
//           <button
//             onClick={onClose}
//             className="rounded-xl border border-border px-5 py-3 font-semibold"
//           >
//             Close
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// function Row({ label, value }) {
//   return (
//     <div className="flex justify-between">
//       <span className="text-text-secondary">{label}</span>
//       <span className="font-semibold text-brand-navy">{value}</span>
//     </div>
//   );
// }
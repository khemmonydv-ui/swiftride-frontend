// export default function StaffLayout({ children }) {
//   return (
//     <div className="flex min-h-screen bg-surface">
//       {/* Staff Sidebar */}
//       <aside className="w-64 shrink-0 bg-brand-navy">
//         {/* Sidebar component will be added by the team */}
//       </aside>

//       {/* Main Area */}
//       <div className="flex min-w-0 flex-1 flex-col">
//         {/* Staff Navbar will be added by the team */}

//         <main className="flex-1 p-6 md:p-8">
//           {children}
//         </main>
//       </div>
//     </div>
//   );
// }


import Sidebar from "../../components/staff/Sidebar";
import Navbar from "../../components/staff/Navbar";

export default function StaffLayout({ children }) {
  return (
    <div className="min-h-screen bg-white">
      <Sidebar />
      <div className="ml-72">
        <Navbar />
        <main className="p-8">{children}</main>
      </div>
    </div>
  );
}
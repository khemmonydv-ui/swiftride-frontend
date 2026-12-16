import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";

export default function CustomerLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1 pt-[88px]">
        {children}
      </main>

      <Footer />
    </div>
  );
}
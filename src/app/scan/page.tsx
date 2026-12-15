import { Footer } from "../components/homepage/Footer";
import { Header } from "../movies/[id]/components/Header";
import { Scanner } from "./components/Scanner";

export default function ScanPage() {
  return (
    <div className="min-h-screen bg-white text-[#0A0A0A] dark:bg-[#0A0A0A] dark:text-[#FAFAFA]">
      <Header />
      <main>
        <Scanner />
      </main>
      <Footer />
    </div>
  );
}
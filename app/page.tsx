import Footer from "@/components/footer";
import HeroSection from "@/components/hero";
import Navbar from "@/components/navbar";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-[70vh] flex flex-col">
      <Navbar />
      <div className="flex-grow">
        <HeroSection />
      </div>
      <Footer />
    </div>
  );
}

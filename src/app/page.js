import Image from "next/image";
import Card from "./components/Card";
import { ExperienceData } from "@/app/Data/ExperienceData";
import CardsContainer from "./Home/CardsContainer";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import SearchBar from "./components/SearchBar";
import Footer from "./components/Footer";
import CTASection from "./components/CTASection ";
import DealsSection from "./components/StatsSection"; // Replaced StatsSection
import TravelTips from "./components/TravelTips";

export default function Home() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />

      <HeroSection />

      <div className="relative -mt-16 z-20">
        <SearchBar />
      </div>

      <CardsContainer />

      <TravelTips />

      <DealsSection />

      <CTASection />

      <Footer />
    </div>
  )
}

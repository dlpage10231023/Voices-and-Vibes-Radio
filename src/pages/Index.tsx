import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import { Link } from "react-router-dom";
import HomeBottomBar from "@/components/HomeBottomBar";
import Ticker from "@/components/Ticker";
import About from "@/components/About";
import ListenNow from "@/components/ListenNow";
import WeeklySchedule from "@/components/WeeklySchedule";
import HomeDoorways from "@/components/HomeDoorways";
import Footer from "@/components/Footer";


const Index = () => {
  return (
    <div className="relative min-h-screen bg-background pb-[76px] overflow-x-hidden">
      <Navbar />
      <Link
        to="/station-music"
        className="absolute top-[80px] right-[5vw] z-20 text-[10px] font-bold tracking-[0.14em] uppercase text-primary no-underline hover:text-secondary transition-colors"
      >
        🎵 Station Music →
      </Link>
      <Hero />
      <Ticker />
      <About />
      <ListenNow />
      <WeeklySchedule />
      <HomeDoorways />
      <Footer />
      <HomeBottomBar />
    </div>
  );
};

export default Index;

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GospelSunday from "@/components/GospelSunday";

const GospelSundayPage = () => (
  <div className="min-h-screen bg-background overflow-x-hidden pt-[52px]">
    <Navbar />
    <GospelSunday />
    <Footer />
  </div>
);

export default GospelSundayPage;

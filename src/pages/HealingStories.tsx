import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookSpotlight from "@/components/BookSpotlight";

const HealingStories = () => (
  <div className="min-h-screen bg-background overflow-x-hidden pt-[52px]">
    <Navbar />
    <BookSpotlight />
    <Footer />
  </div>
);

export default HealingStories;

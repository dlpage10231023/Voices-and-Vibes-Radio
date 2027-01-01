import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RecordBar from "@/components/RecordBar";

const StationMusic = () => (
  <div className="min-h-screen bg-background overflow-x-hidden pt-[52px]">
    <Navbar />
    <section className="py-[100px] px-[5vw]">
      <div className="max-w-[1100px] mx-auto">
        <div className="text-[10px] tracking-[0.35em] uppercase text-primary mb-3 flex items-center gap-3">
          <span className="block w-5 h-0.5 bg-primary" />
          Voices &amp; Vibes Radio
        </div>
        <h1 className="font-montserrat text-[clamp(2rem,4vw,3rem)] font-black text-foreground mb-10 tracking-tight uppercase">
          Station <span className="font-dancing text-[1.4em] font-bold normal-case text-secondary tracking-normal">Music</span>
        </h1>
        <RecordBar inline />
      </div>
    </section>
    <Footer />
  </div>
);

export default StationMusic;

import { Link } from "react-router-dom";
import { Music } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useArtists, type Artist } from "@/hooks/useArtists";

const ArtistCard = ({ artist }: { artist: Artist }) => (
  <>
    <span className="w-24 h-24 rounded-full overflow-hidden border border-primary/40 flex items-center justify-center bg-primary/10">
      {artist.image_url ? (
        <img src={artist.image_url} alt={artist.artist_name.trim()} className="w-full h-full object-cover" />
      ) : (
        <Music className="w-8 h-8 text-primary/60" strokeWidth={1.5} />
      )}
    </span>
    <span className="font-montserrat font-black text-[1rem] text-foreground text-center">{artist.artist_name.trim()}</span>
    {artist.track_title && (
      <span className="font-dancing font-bold text-[1.2rem] text-secondary text-center leading-tight">{artist.track_title}</span>
    )}
    {artist.genres && <span className="text-[11px] text-muted text-center">{artist.genres}</span>}
  </>
);

const tileClass = "bg-card border border-primary/15 p-6 flex flex-col items-center gap-2 no-underline";

const Artists = () => {
  const { data: artists = [], isLoading, isError } = useArtists();

  return (
    <div className="min-h-screen bg-background overflow-x-hidden pt-[52px]">
      <Navbar />
      <section className="py-[100px] px-[5vw]">
        <div className="max-w-[1100px] mx-auto">
          <div className="text-[10px] tracking-[0.35em] uppercase text-primary mb-3 flex items-center gap-3">
            <span className="block w-5 h-0.5 bg-primary" />
            Artist Spotlight
          </div>
          <h1 className="font-montserrat text-[clamp(2rem,4vw,3rem)] font-black text-foreground mb-10 tracking-tight uppercase">
            Featured <span className="font-dancing text-[1.4em] font-bold normal-case text-secondary tracking-normal">Artists</span>
          </h1>

          {isLoading && <p className="text-[13px] text-muted">Loading artists…</p>}
          {isError && <p className="text-[13px] text-muted">The artists could not be loaded. Please try again.</p>}

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {artists.map((artist) =>
              artist.is_active ? (
                <Link key={artist.id} to="/new-artist" className={`${tileClass} hover:border-primary hover:-translate-y-[3px] transition-all`}>
                  <ArtistCard artist={artist} />
                </Link>
              ) : (
                <div key={artist.id} className={tileClass}>
                  <ArtistCard artist={artist} />
                </div>
              )
            )}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Artists;

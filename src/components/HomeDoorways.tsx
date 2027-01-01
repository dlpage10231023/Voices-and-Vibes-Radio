import { Link } from "react-router-dom";
import { Music } from "lucide-react";
import { useArtists } from "@/hooks/useArtists";

const cardClass =
  "bg-card border border-primary/15 p-8 flex flex-col justify-between gap-6 min-h-[230px] h-full";
const kickerClass =
  "text-[10px] tracking-[0.35em] uppercase text-primary mb-3 flex items-center gap-3";
const headingClass =
  "font-montserrat text-[clamp(1.4rem,2.4vw,1.9rem)] font-black text-foreground tracking-tight uppercase leading-tight";
const scriptClass =
  "font-dancing text-[1.4em] font-bold normal-case text-secondary tracking-normal";
const linkClass =
  "text-[11px] font-bold tracking-[0.12em] uppercase text-primary no-underline hover:text-secondary transition-colors w-fit";

const HomeDoorways = () => {
  const { data: artists = [] } = useArtists();
  const featured = artists.filter((a) => a.is_active);

  return (
    <section className="py-[70px] px-[5vw] bg-background">
      <div className="max-w-[1100px] mx-auto flex flex-col gap-6">
        {/* Gospel Sunday */}
        <div id="gospel" className={`${cardClass} min-h-0 md:flex-row md:items-center`}>
          <div>
            <div className={kickerClass}>
              <span className="block w-5 h-0.5 bg-primary" />
              Every Sunday
            </div>
            <h2 className={headingClass}>
              Gospel <span className={scriptClass}>Sunday</span>
            </h2>
          </div>
          <Link to="/gospel-sunday" className={linkClass}>
            Visit Gospel Sunday →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* Featured Artists */}
          <div id="artist-spotlight" className={cardClass}>
            <div>
              <div className={kickerClass}>
                <span className="block w-5 h-0.5 bg-primary" />
                Artist Spotlight
              </div>
              <h2 className={headingClass}>
                Featured <span className={scriptClass}>Artists</span>
              </h2>
              <div className="flex flex-wrap gap-5 mt-5">
                {featured.map((artist) => (
                  <Link
                    key={artist.id}
                    to="/new-artist"
                    className="flex flex-col items-center gap-2 no-underline group w-[84px]"
                  >
                    <span className="w-16 h-16 rounded-full overflow-hidden border border-primary/40 group-hover:border-primary transition-colors flex items-center justify-center bg-primary/10">
                      {artist.image_url ? (
                        <img
                          src={artist.image_url}
                          alt={artist.artist_name.trim()}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Music className="w-6 h-6 text-primary/60" strokeWidth={1.5} />
                      )}
                    </span>
                    <span className="text-[11px] text-foreground text-center leading-tight group-hover:text-primary transition-colors">
                      {artist.artist_name.trim()}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
            <Link to="/artists" className={linkClass}>
              See all artists →
            </Link>
          </div>

          {/* Healing Stories */}
          <div id="books" className={cardClass}>
            <div>
              <div className={kickerClass}>
                <span className="block w-5 h-0.5 bg-primary" />
                Youth Book Spotlight
              </div>
              <h2 className={headingClass}>
                Healing Stories for <span className={scriptClass}>Young Hearts</span>
              </h2>
            </div>
            <Link to="/healing-stories" className={linkClass}>
              Visit Healing Stories →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeDoorways;

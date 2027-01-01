import AudioPlayer from "./AudioPlayer";

const ListenNow = () => {
  return (
    <section
      id="listen"
      className="py-10 px-[5vw] relative"
      style={{ background: "#0a0a0a" }}
    >
      <div
        className="max-w-[1100px] mx-auto grid grid-cols-1 min-[861px]:grid-cols-[1fr_400px] items-center gap-8"
      >
        {/* Left — text */}
        <div>
          <div
            className="font-montserrat mb-3"
            style={{
              fontSize: "11px",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "#009B9B",
              fontWeight: 700,
            }}
          >
            Listen Now
          </div>
          <h2 className="font-montserrat text-foreground text-[clamp(1.6rem,3vw,2.2rem)] font-black uppercase leading-[1.1] mb-4">
            The Sound of{" "}
            <span className="font-dancing italic normal-case" style={{ color: "#E8624A" }}>
              Healing
            </span>
          </h2>
          <p
            className="font-montserrat leading-[1.6] max-w-[520px]"
            style={{ fontSize: "13px", color: "#8ab8b8", fontWeight: 300 }}
          >
            Experience the Voices &amp; Vibes sound — smooth jazz meets
            afrobeats groove, therapy-inspired and restorative. Choose your
            mood and let it play while you explore the site.
          </p>
        </div>

        {/* Right — player */}
        <AudioPlayer />
      </div>

      <style>{`
        #listen .max-w-\\[480px\\] {
          max-width: 100%;
          padding: 1.5rem 1.25rem !important;
        }
      `}</style>
    </section>
  );
};

export default ListenNow;

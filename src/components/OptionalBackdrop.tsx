import { useState } from "react";

// Media stays invisible until it loads; missing files leave the original card intact.
// Media sits at high opacity so its colors show; the light scrim keeps the words readable.
const OptionalBackdrop = ({ image, video }: { image: string; video?: string }) => {
  const [imageReady, setImageReady] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
      <img
        src={image}
        alt=""
        loading="lazy"
        onLoad={() => setImageReady(true)}
        onError={() => setImageReady(false)}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${imageReady ? "opacity-80" : "opacity-0"}`}
      />
      {video && (
        <video
          src={video}
          muted
          autoPlay
          loop
          playsInline
          preload="metadata"
          onLoadedData={() => setVideoReady(true)}
          onError={() => setVideoReady(false)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${videoReady ? "opacity-80" : "opacity-0"}`}
        />
      )}
      {(imageReady || videoReady) && (
        <>
          <div className="absolute inset-0 bg-background/25" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-background/20 to-transparent" />
        </>
      )}
    </div>
  );
};

export default OptionalBackdrop;

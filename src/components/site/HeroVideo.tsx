import { useState } from "react";
import heroImg from "@/assets/hero-clinic.jpg";

/**
 * Cinematic full-screen hero background.
 * Drop a video file URL into `videoSrc` (mp4 / webm) to enable autoplay video.
 * Until then a high-end still with subtle Ken-Burns motion is shown.
 */
export function HeroVideo({ videoSrc }: { videoSrc?: string }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="absolute inset-0 overflow-hidden">
      <img
        src={heroImg}
        alt=""
        aria-hidden
        className={`absolute inset-0 size-full object-cover ${videoSrc && loaded ? "opacity-0" : "opacity-100 animate-[kenburns_22s_ease-in-out_infinite_alternate]"}`}
      />
      {videoSrc && (
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={heroImg}
          onLoadedData={() => setLoaded(true)}
          className="absolute inset-0 size-full object-cover"
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      )}
      <div className="absolute inset-0 bg-[#0B2341]/55" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0B2341]/70 to-transparent" />
      <style>{`
        @keyframes kenburns {
          0%   { transform: scale(1.05) translate3d(0,0,0); }
          100% { transform: scale(1.18) translate3d(-2%, -1%, 0); }
        }
      `}</style>
    </div>
  );
}

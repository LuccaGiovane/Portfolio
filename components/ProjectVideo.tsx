"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

const subscribe = (onChange: () => void) => {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
const getSnapshot = () => window.matchMedia(REDUCED_MOTION).matches;
const getServerSnapshot = () => false;

type Props = {
  src: string;
  poster: string;
  label: string;
};

/**
 * Demo em vídeo do projeto: mudo e em loop, mas respeitando
 * prefers-reduced-motion, como o resto do site (ver globals.css). Quem pediu
 * menos movimento vê o poster parado, com os controles nativos para tocar sob
 * demanda. O play acontece no client (sem `autoPlay`) para não haver nem um
 * instante de movimento antes de a preferência ser lida; sem JS, fica o poster.
 */
export default function ProjectVideo({ src, poster, label }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const reducedMotion = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (reducedMotion) {
      video.pause();
      return;
    }
    video.muted = true; // autoplay só é liberado para vídeo mudo
    video.play().catch(() => {
      // bloqueado mesmo assim (ex.: modo economia de bateria) — fica o poster
    });
  }, [reducedMotion]);

  return (
    <video
      ref={ref}
      className="h-full w-full object-cover"
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      controls={reducedMotion}
      aria-label={label}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}

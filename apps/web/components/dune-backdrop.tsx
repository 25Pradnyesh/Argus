"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import Particles from "@/components/react-bits/Particles";

/** Desert horizon: low sun, three drifting dune ridges and blowing sand. Decorative only. */
export function DuneBackdrop() {
  const { resolvedTheme } = useTheme();
  const [colors, setColors] = useState<string[] | null>(null);

  // WebGL needs literal colours, so read the theme tokens once the theme class is applied.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const css = getComputedStyle(document.documentElement);
      setColors(["--brass", "--brass", "--foreground"].map((v) => css.getPropertyValue(v).trim()));
    });
    return () => cancelAnimationFrame(frame);
  }, [resolvedTheme]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="dune-sun absolute right-[8%] top-[10%] size-56 rounded-full sm:size-80" />
      {colors && (
        <Particles
          className="absolute inset-0"
          particleColors={colors}
          particleCount={260}
          particleSpread={12}
          particleBaseSize={55}
          speed={0.08}
          alphaParticles
          moveParticlesOnHover={false}
        />
      )}
      <svg className="absolute inset-x-0 bottom-0 h-[45%] w-full" viewBox="0 0 1440 320" preserveAspectRatio="none">
        <path className="dune-ridge fill-brass/10" d="M-80 190C180 90 360 120 600 180S1010 80 1250 130s250 70 270 60v180H-80Z" />
        <path className="dune-ridge dune-ridge-2 fill-brass/15" d="M-80 260C200 250 330 150 560 190s330 110 560 50 300-60 400-30v160H-80Z" />
        <path className="dune-ridge dune-ridge-3 fill-background" d="M-80 300c260-10 420-70 700-30s420 30 600-20 250-10 300 0v120H-80Z" />
      </svg>
    </div>
  );
}

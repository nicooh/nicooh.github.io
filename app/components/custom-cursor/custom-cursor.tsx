"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { mountPointer } from "./pointer";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<SVGPathElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const cursor = cursorRef.current;
    const trail = trailRef.current;

    if (cursor && trail) return mountPointer(cursor, trail);
  }, [pathname]);

  return (
    <div ref={cursorRef} className="custom-cursor" aria-hidden="true">
      <svg className="custom-cursor__trail" focusable="false">
        <defs>
          <filter
            id="cursor-glass-refraction"
            x="-20%"
            y="-20%"
            width="140%"
            height="140%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012"
              numOctaves="2"
              seed="8"
              result="noise"
            />
            <feGaussianBlur in="noise" stdDeviation="3" result="smoothNoise" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="smoothNoise"
              scale="30"
              xChannelSelector="R"
              yChannelSelector="G"
              result="refraction"
            />
            <feGaussianBlur in="refraction" stdDeviation="1.5" />
          </filter>
        </defs>
        <path ref={trailRef} />
      </svg>

      <div className="custom-cursor__glass" />
      <div className="custom-cursor__circle" />
      <span className="custom-cursor__label" lang="it">SCOPRI</span>
    </div>
  );
}

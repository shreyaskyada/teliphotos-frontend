import Image from "next/image";
import type { CSSProperties } from "react";

// Resting and spread-out positions; the fan opens when the surrounding .group is hovered or focused
const FAN = [
  { src: "/hero/h5.jpg", x: -92, y: 18, r: -13, x2: -150, y2: 22, r2: -19 },
  { src: "/hero/h3.jpg", x: -31, y: 2, r: -4.5, x2: -52, y2: -6, r2: -7 },
  { src: "/hero/h8.jpg", x: 31, y: 2, r: 4.5, x2: 52, y2: -6, r2: 7 },
  { src: "/hero/h4.jpg", x: 92, y: 18, r: 13, x2: 150, y2: 22, r2: 19 },
];

export function PhotoFan() {
  return (
    <div aria-hidden="true" className="relative mx-auto h-[170px] w-full max-w-[420px] scale-[0.8] sm:scale-100">
      {FAN.map((card) => (
        <div
          key={card.src}
          className="fan-card absolute left-1/2 top-1/2 h-[150px] w-[112px] overflow-hidden rounded-[14px] border border-white/15 bg-panel shadow-2xl shadow-black/60"
          style={
            {
              "--x": `${card.x}px`,
              "--y": `${card.y}px`,
              "--r": `${card.r}deg`,
              "--x2": `${card.x2}px`,
              "--y2": `${card.y2}px`,
              "--r2": `${card.r2}deg`,
            } as CSSProperties
          }
        >
          <Image src={card.src} alt="" fill sizes="112px" className="object-cover" />
        </div>
      ))}
    </div>
  );
}

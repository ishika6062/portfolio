"use client";
import { useState } from "react";
export default function Art() {
  const [turn, rotate] = useState(0);
  return (
    <button
      className="planet"
      aria-label="Tilt the planet"
      title="Tilt the planet"
      onClick={() => rotate((n) => n + 1)}
    >
      <svg viewBox="-320 -260 640 520" aria-hidden="true">
        <defs>
          <path
            id="spark"
            d="M0-38C3-10 7-4 32 0 7 4 3 10 0 38-3 10-7 4-32 0-7-4-3-10 0-38"
          />
        </defs>
        <g
          className="orbit"
          style={{
            transform: "rotate(" + [-24, 18, -44, 6][turn % 4] + "deg)",
          }}
        >
          {[0, 1, 2].map((i) => (
            <ellipse
              key={i}
              rx={299 - i * 13}
              ry={62 - i * 7}
              fill="none"
              stroke="currentColor"
              strokeWidth={i === 0 ? 1.8 : 0.7}
            />
          ))}
          <circle r="198" fill="var(--bg)" />
          <image
            href="/planet.webp"
            x="-200"
            y="-200"
            width="400"
            height="400"
            className="sphere"
          />
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              d={`M${-299 + i * 13} 0 a${299 - i * 13} ${62 - i * 7} 0 0 0 ${598 - i * 26} 0`}
              fill="none"
              stroke="currentColor"
              strokeWidth={i === 0 ? 2 : 1}
            />
          ))}
          <circle cx="228" cy="40" r="9" fill="var(--pop)" />
        </g>
        <use href="#spark" transform="translate(-215 -135)" fill="var(--pop)" />
        <use
          href="#spark"
          transform="translate(-256 -96) scale(.4)"
          fill="currentColor"
        />
        <use
          href="#spark"
          transform="translate(218 130) scale(.65)"
          fill="currentColor"
        />
        <use
          href="#spark"
          transform="translate(106 -214) scale(.32)"
          fill="currentColor"
        />
      </svg>
    </button>
  );
}

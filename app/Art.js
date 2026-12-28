import { useState } from "react";
import { Shuffle } from "lucide-react";
export default function Art() {
  const [shape, set] = useState(0);
  return (
    <div className="art">
      <svg
        key={shape}
        aria-hidden="true"
        viewBox="-260 -260 520 520"
        fill="none"
        stroke="currentColor"
      >
        {[0, 1, 2, 3].map((i) => (
          <path
            key={i}
            transform={"rotate(" + i * 90 + ")"}
            d="M-244 -237h14m-7 -7v14"
            strokeWidth="1.4"
          />
        ))}
        <g transform="rotate(-28)">
          {Array.from({ length: 144 }, (_, i) => {
            const t = (i * Math.PI) / 72,
              wave = Math.sin((shape + 2) * t + 0.7);
            return (
              <ellipse
                key={i}
                transform={`rotate(${i * 2.5}) translate(${(126 + 25 * wave).toFixed(3)} 0) rotate(${(38 + 34 * Math.cos(t * (2 + shape))).toFixed(3)})`}
                rx={(78 + 21 * wave).toFixed(3)}
                ry={(116 - 10 * wave).toFixed(3)}
                strokeWidth="1.12"
              />
            );
          })}
        </g>
      </svg>
      <button
        onClick={() => set((shape + 1) % 3)}
        aria-label="Change line sculpture"
        title="Change line sculpture"
      >
        <Shuffle size={17} />
      </button>
    </div>
  );
}

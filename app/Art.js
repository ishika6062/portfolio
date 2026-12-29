import { useState } from "react";
import { motion } from "motion/react";

const screens = [
  "M-38 -31h12v27h-12z M26 -31h12v27H26z M-49 9h10v10h10v9h58v-9h10V9h10v12H39v9H29v9h-58v-9h-10v-9h-10z",
  "M-50 -24h10v-10h30v10h20v-10h30v10h10V6H40v10H30v10H20v10H10v10h-20V36h-10V26h-10V16h-10V6h-10z",
  "M-60 -5l28 -24 8 10-22 19 22 19-8 10-28-24z M60 -5L32 -29l-8 10L46 0 24 19l8 10 28-24z M-16 38L6 -38h12L-4 38z",
];

export default function Art() {
  const [face, change] = useState(0);
  return (
    <button
      className="art"
      onClick={() => change((face + 1) % screens.length)}
      aria-label="Change computer display"
      title="Click to change the screen"
    >
      <svg
        viewBox="0 0 540 510"
        aria-hidden="true"
        stroke="#0A0A0A"
        strokeWidth="4"
        strokeLinejoin="round"
        fill="#007BA7"
      >
        <defs>
          <pattern id="dots" width="5" height="5" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.25" fill="#0A0A0A" stroke="none" />
          </pattern>
          <pattern id="scan" width="4" height="5" patternUnits="userSpaceOnUse">
            <path d="M0 0h4" stroke="#007BA7" strokeWidth="1.6" />
          </pattern>
          <path
            id="star"
            d="M0-31Q2-2 24 0Q2 2 0 31Q-2 2-24 0Q-2-2 0-31Z"
            stroke="none"
          />
        </defs>
        <g fill="#FF2D95">
          <use href="#star" transform="translate(75 119)" />
          <use href="#star" transform="translate(471 259) scale(1.2)" />
          <use href="#star" transform="translate(408 43) scale(.6)" />
        </g>
        <use href="#star" transform="translate(43 160) scale(.48)" />
        <use href="#star" transform="translate(505 225) scale(.55)" />
        <g fill="none" stroke="#007BA7" strokeWidth="6">
          <path d="M355 324C467 290 555 343 476 365S387 391 412 416" />
          <path d="M148 316C12 310 9 378 118 399" />
        </g>
        <g transform="translate(102 93) skewY(9)">
          <path d="M25 234v36l228 1 76-50v-38Z" fill="#00445e" />
          <path d="M234 4l6 247 92-59q10-6 10-21V-48q0-13-15-15Z" />
          <path
            d="M246 6v240l86-54q10-6 10-21V-48q0-13-15-15Z"
            fill="url(#dots)"
          />
          <path d="M9 0l86-58q8-6 20-6h211q10 0 13 7L247 7Z" fill="#52c6e6" />
          <path d="M85-20h117l29-18H114Z" fill="#0A0A0A" />
          {Array.from({ length: 13 }, (_, i) => (
            <path
              key={i}
              d={`M${91 + i * 9} -20l27-18`}
              stroke="#52c6e6"
              strokeWidth="3"
            />
          ))}
          <rect width="253" height="255" rx="17" />
          <path
            d="M5 222V19Q5 5 20 5H234"
            fill="none"
            stroke="#58d3ed"
            strokeWidth="3"
          />
          <rect
            x="19"
            y="20"
            width="215"
            height="167"
            rx="24"
            fill="#00384d"
            stroke="#004661"
          />
          <path
            d="M27 167l13-13 174-1 15 17q-4 14-20 14H43q-11 0-16-17"
            fill="#52c6e6"
            stroke="none"
          />
          <rect x="33" y="32" width="188" height="139" rx="23" fill="#0A0A0A" />
          <rect
            x="33"
            y="32"
            width="188"
            height="139"
            rx="23"
            fill="url(#scan)"
            opacity=".42"
          />
          <g transform="translate(127 101)" fill="#FF2D95" stroke="none">
            <motion.path
              key={face}
              d={screens[face]}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            />
          </g>
          <rect x="131" y="209" width="99" height="8" rx="4" fill="#0A0A0A" />
          <rect x="24" y="206" width="23" height="23" rx="4" fill="#FF2D95" />
          <path d="M30 218h11m-5-6v12" strokeWidth="3" />
          <path d="M212 230h15" stroke="#FF2D95" />
          {Array.from({ length: 9 }, (_, i) => (
            <path
              key={i}
              d={`M${265 + i * 8} ${174 - i * 5}v43`}
              strokeWidth="5"
            />
          ))}
        </g>
        <g transform="translate(106 375) skewY(9)">
          <path d="M-66 39v15l254 2 70-47V-5Z" fill="#004760" />
          <path d="M-66 39L0-8h258l-70 49Z" fill="#52c6e6" />
          <g transform="translate(9 -2) skewX(-53)" strokeWidth="2.5">
            {[0, 1, 2, 3].map((r) =>
              Array.from({ length: 12 }, (_, k) =>
                r === 3 && k > 2 && k < 8 ? null : (
                  <rect
                    key={r * 12 + k}
                    x={k * 19}
                    y={r * 9}
                    width={r === 3 && k === 2 ? 111 : 16}
                    height="7"
                    rx="1"
                    fill={
                      (k === 11 && r === 2) || (!k && !r)
                        ? "#FF2D95"
                        : "#007BA7"
                    }
                  />
                ),
              ),
            )}
          </g>
        </g>
        <path d="M371 452q-6-13 7-24l21-16q15-12 37-1t9 24l-22 20q-22 18-52-3Z" />
        <path d="M376 434q26 9 45 3l22-18M401 436l24-28" fill="none" />
      </svg>
    </button>
  );
}

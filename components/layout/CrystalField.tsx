"use client";

import { useEffect, useState, type CSSProperties } from "react";

type ButterflySpec = {
  id: string;
  w: number;
  duration: number;
  delay: number;
  tilt: number;
  blur: number;
  opacity: number;
  depth: "far" | "mid" | "near";
  flap: number;
  hue: number;
  path: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  startX: string;
  startY: string;
};

const BUTTERFLIES: ButterflySpec[] = [
  { id: "b1", w: 68, duration: 48, delay: 0, tilt: -8, blur: 0, opacity: 0.72, depth: "mid", flap: 1.7, hue: 0, path: 1, startX: "6%", startY: "18%" },
  { id: "b2", w: 50, duration: 56, delay: -8, tilt: 12, blur: 0, opacity: 0.68, depth: "mid", flap: 2.0, hue: 4, path: 2, startX: "78%", startY: "12%" },
  { id: "b3", w: 90, duration: 68, delay: -14, tilt: -16, blur: 1.8, opacity: 0.42, depth: "far", flap: 2.3, hue: -3, path: 3, startX: "12%", startY: "62%" },
  { id: "b4", w: 56, duration: 42, delay: -4, tilt: 6, blur: 0, opacity: 0.74, depth: "mid", flap: 1.5, hue: 2, path: 4, startX: "88%", startY: "48%" },
  { id: "b5", w: 118, duration: 74, delay: -20, tilt: -4, blur: 6, opacity: 0.28, depth: "near", flap: 2.6, hue: 0, path: 5, startX: "42%", startY: "72%" },
  { id: "b6", w: 44, duration: 44, delay: -10, tilt: 22, blur: 0, opacity: 0.7, depth: "mid", flap: 1.55, hue: 6, path: 6, startX: "2%", startY: "42%" },
  { id: "b7", w: 78, duration: 62, delay: -16, tilt: -12, blur: 2.2, opacity: 0.45, depth: "far", flap: 2.1, hue: -4, path: 7, startX: "70%", startY: "78%" },
  { id: "b8", w: 134, duration: 80, delay: -24, tilt: 4, blur: 9, opacity: 0.24, depth: "near", flap: 2.9, hue: 1, path: 8, startX: "55%", startY: "8%" },
  { id: "b9", w: 40, duration: 38, delay: -3, tilt: -24, blur: 0, opacity: 0.76, depth: "mid", flap: 1.35, hue: 5, path: 1, startX: "92%", startY: "28%" },
  { id: "b10", w: 64, duration: 52, delay: -18, tilt: 10, blur: 1.2, opacity: 0.5, depth: "far", flap: 1.9, hue: -2, path: 3, startX: "28%", startY: "8%" },
  { id: "b11", w: 54, duration: 46, delay: -11, tilt: -14, blur: 0, opacity: 0.7, depth: "mid", flap: 1.6, hue: 5, path: 5, startX: "18%", startY: "82%" },
  { id: "b12", w: 100, duration: 70, delay: -22, tilt: 8, blur: 4.5, opacity: 0.32, depth: "near", flap: 2.4, hue: 0, path: 2, startX: "62%", startY: "55%" },
  { id: "b13", w: 46, duration: 50, delay: -13, tilt: -6, blur: 0.8, opacity: 0.55, depth: "far", flap: 1.75, hue: 3, path: 8, startX: "48%", startY: "38%" },
  { id: "b14", w: 72, duration: 58, delay: -17, tilt: 18, blur: 0, opacity: 0.66, depth: "mid", flap: 1.9, hue: -5, path: 4, startX: "8%", startY: "58%" },
];

function ButterflySvg({ uid, hue }: { uid: string; hue: number }) {
  const id = `bf-${uid}`;
  const h = 198 + hue;

  return (
    <svg className="crystal-butterfly__svg" viewBox="0 0 120 100" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-upper`} x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor={`hsla(${h}, 55%, 96%, 0.95)`} />
          <stop offset="35%" stopColor={`hsla(${h + 4}, 48%, 82%, 0.72)`} />
          <stop offset="70%" stopColor={`hsla(${h + 8}, 42%, 68%, 0.55)`} />
          <stop offset="100%" stopColor={`hsla(${h + 12}, 38%, 58%, 0.42)`} />
        </linearGradient>
        <linearGradient id={`${id}-lower`} x1="30%" y1="10%" x2="70%" y2="100%">
          <stop offset="0%" stopColor={`hsla(${h + 2}, 50%, 90%, 0.78)`} />
          <stop offset="55%" stopColor={`hsla(${h + 8}, 44%, 72%, 0.5)`} />
          <stop offset="100%" stopColor={`hsla(${h + 14}, 40%, 60%, 0.38)`} />
        </linearGradient>
        <radialGradient id={`${id}-glass`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor={`hsla(${h}, 60%, 98%, 0.85)`} />
          <stop offset="45%" stopColor={`hsla(${h + 6}, 45%, 78%, 0.35)`} />
          <stop offset="100%" stopColor={`hsla(${h + 12}, 40%, 62%, 0.12)`} />
        </radialGradient>
        <linearGradient id={`${id}-body`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor={`hsla(${h}, 35%, 92%, 0.95)`} />
          <stop offset="50%" stopColor={`hsla(${h + 6}, 32%, 72%, 0.85)`} />
          <stop offset="100%" stopColor={`hsla(${h + 10}, 30%, 58%, 0.7)`} />
        </linearGradient>
        <filter id={`${id}-soft`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="1.4" result="blur" />
          <feFlood floodColor={`hsla(${h}, 50%, 78%, 0.55)`} result="color" />
          <feComposite in="color" in2="blur" operator="in" result="glow" />
          <feMerge>
            <feMergeNode in="glow" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g filter={`url(#${id}-soft)`} className="crystal-butterfly__body-group">
        {/* Left upper wing */}
        <g className="crystal-butterfly__wing crystal-butterfly__wing--left">
          <path
            d="M59 44
               C48 28, 28 14, 14 18
               C4 22, 2 36, 10 46
               C18 56, 36 54, 59 46 Z"
            fill={`url(#${id}-upper)`}
          />
          <path
            d="M59 44
               C48 28, 28 14, 14 18
               C4 22, 2 36, 10 46
               C18 56, 36 54, 59 46 Z"
            fill={`url(#${id}-glass)`}
          />
          {/* Left lower wing */}
          <path
            d="M59 47
               C44 52, 26 64, 20 78
               C16 88, 28 90, 40 82
               C50 74, 56 60, 59 48 Z"
            fill={`url(#${id}-lower)`}
          />
          <path
            d="M59 47
               C44 52, 26 64, 20 78
               C16 88, 28 90, 40 82
               C50 74, 56 60, 59 48 Z"
            fill={`url(#${id}-glass)`}
            opacity="0.7"
          />
          {/* Crystal veins — luminous, not dark */}
          <path
            d="M54 42 C40 32, 24 26, 14 28
               M52 46 C38 48, 26 56, 22 66
               M50 44 C42 40, 32 40, 26 44
               M48 50 C40 56, 34 66, 32 74"
            stroke={`hsla(${h + 8}, 40%, 88%, 0.7)`}
            strokeWidth="0.55"
            fill="none"
            strokeLinecap="round"
          />
          {/* Specular glints */}
          <ellipse cx="28" cy="30" rx="5" ry="2.2" fill={`hsla(${h}, 40%, 100%, 0.55)`} transform="rotate(-28 28 30)" />
          <ellipse cx="36" cy="58" rx="3.2" ry="1.4" fill={`hsla(${h}, 40%, 100%, 0.4)`} transform="rotate(18 36 58)" />
        </g>

        {/* Right upper wing */}
        <g className="crystal-butterfly__wing crystal-butterfly__wing--right">
          <path
            d="M61 44
               C72 28, 92 14, 106 18
               C116 22, 118 36, 110 46
               C102 56, 84 54, 61 46 Z"
            fill={`url(#${id}-upper)`}
          />
          <path
            d="M61 44
               C72 28, 92 14, 106 18
               C116 22, 118 36, 110 46
               C102 56, 84 54, 61 46 Z"
            fill={`url(#${id}-glass)`}
          />
          {/* Right lower wing */}
          <path
            d="M61 47
               C76 52, 94 64, 100 78
               C104 88, 92 90, 80 82
               C70 74, 64 60, 61 48 Z"
            fill={`url(#${id}-lower)`}
          />
          <path
            d="M61 47
               C76 52, 94 64, 100 78
               C104 88, 92 90, 80 82
               C70 74, 64 60, 61 48 Z"
            fill={`url(#${id}-glass)`}
            opacity="0.7"
          />
          <path
            d="M66 42 C80 32, 96 26, 106 28
               M68 46 C82 48, 94 56, 98 66
               M70 44 C78 40, 88 40, 94 44
               M72 50 C80 56, 86 66, 88 74"
            stroke={`hsla(${h + 8}, 40%, 88%, 0.7)`}
            strokeWidth="0.55"
            fill="none"
            strokeLinecap="round"
          />
          <ellipse cx="92" cy="30" rx="5" ry="2.2" fill={`hsla(${h}, 40%, 100%, 0.55)`} transform="rotate(28 92 30)" />
          <ellipse cx="84" cy="58" rx="3.2" ry="1.4" fill={`hsla(${h}, 40%, 100%, 0.4)`} transform="rotate(-18 84 58)" />
        </g>

        {/* Slender icy body */}
        <ellipse cx="60" cy="50" rx="2.1" ry="12.5" fill={`url(#${id}-body)`} />
        <ellipse cx="60" cy="50" rx="1.1" ry="10" fill={`hsla(${h}, 50%, 98%, 0.45)`} />
        {/* Head */}
        <circle cx="60" cy="36.5" r="2.4" fill={`hsla(${h}, 40%, 94%, 0.9)`} />
        <circle cx="60" cy="35.5" r="1.1" fill={`hsla(${h}, 50%, 100%, 0.65)`} />
        {/* Antennae */}
        <path
          d="M58.5 34.5 C55 28, 51 24, 48 22.5
             M61.5 34.5 C65 28, 69 24, 72 22.5"
          stroke={`hsla(${h + 6}, 35%, 78%, 0.75)`}
          strokeWidth="0.7"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="48" cy="22.5" r="0.9" fill={`hsla(${h}, 45%, 96%, 0.85)`} />
        <circle cx="72" cy="22.5" r="0.9" fill={`hsla(${h}, 45%, 96%, 0.85)`} />
      </g>
    </svg>
  );
}

export function CrystalField() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(!reduce);
  }, []);

  return (
    <div className="crystal-field" aria-hidden="true" data-animated={enabled ? "true" : "false"}>
      <div className="crystal-field__sky" />
      <div className="crystal-field__veil" />
      <div className="crystal-field__bloom" />

      <div className="crystal-field__stage">
        {BUTTERFLIES.map((butterfly) => (
          <div
            key={butterfly.id}
            className={`crystal-butterfly crystal-butterfly--${butterfly.depth} crystal-butterfly--path-${butterfly.path}`}
            style={
              {
                "--cw": `${butterfly.w}px`,
                "--ch": `${Math.round(butterfly.w * 0.83)}px`,
                "--flight-duration": `${butterfly.duration}s`,
                "--flight-delay": `${butterfly.delay}s`,
                "--tilt": `${butterfly.tilt}deg`,
                "--shard-blur": `${butterfly.blur}px`,
                "--shard-opacity": butterfly.opacity,
                "--flap-duration": `${butterfly.flap}s`,
                "--start-x": butterfly.startX,
                "--start-y": butterfly.startY,
              } as CSSProperties
            }
          >
            <div className="crystal-butterfly__face">
              <ButterflySvg uid={butterfly.id} hue={butterfly.hue} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

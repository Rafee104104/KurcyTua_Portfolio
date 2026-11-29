import Image from "next/image";
import { Dna } from "lucide-react";
import { profile } from "@/data/profile";
import { PointerGlow, ScienceEffect } from "./interactive";

const stars = Array.from({ length: 30 }, (_, index) => ({
  x: 15 + ((index * 97 + 39) % 551),
  y: 15 + ((index * 67 + 21) % 428),
  radius: index % 7 === 0 ? 2 : index % 3 === 0 ? 1.35 : 0.8,
}));
const heroImageSizes =
  "(max-width: 760px) 90vw, (max-width: 1152px) 43vw, (max-width: 1480px) 490px, min(1024px, 200px + 21vw)";

export function HeroIllustration() {
  return (
    <div data-hero-art className="hero-figure-wrap">
      <PointerGlow className="hero-figure">
        <div className="hero-science-art" aria-hidden="true">
          {profile.photograph ? (
            <Image
              src={profile.photograph.path}
              alt=""
              fill
              loading="eager"
              fetchPriority="high"
              sizes={heroImageSizes}
              className="hero-photo"
            />
          ) : (
            <Image
              src="/images/dna-helix.webp"
              fill
              loading="eager"
              fetchPriority="high"
              sizes={heroImageSizes}
              alt=""
              className="hero-dna"
            />
          )}
          <svg
            className="science-coordinates"
            viewBox="0 0 580 460"
            fill="none"
          >
            <circle
              cx="295"
              cy="230"
              r="166"
              stroke="currentColor"
              opacity=".17"
            />
            <circle
              cx="295"
              cy="230"
              r="192"
              stroke="currentColor"
              opacity=".1"
              strokeDasharray="3 8"
            />
            <path
              d="M295 24v411M74 230h444"
              stroke="currentColor"
              opacity=".12"
              strokeDasharray="3 8"
            />
            {stars.map(({ x, y, radius }) => (
              <circle
                key={x}
                cx={x}
                cy={y}
                r={radius}
                fill="currentColor"
                opacity={radius > 1 ? 0.54 : 0.26}
              />
            ))}
          </svg>
        </div>
        <ScienceEffect />
        <div className="figure-top" aria-hidden="true">
          <span />
          <span />
        </div>
        <div className="figure-legend">
          <Dna />
          <span>
            {profile.photograph ? profile.name : "DNA double helix"}
            <small>
              {profile.photograph
                ? profile.academicStatus
                : "Scientific illustration"}
            </small>
          </span>
        </div>
      </PointerGlow>
    </div>
  );
}

export function ResearchArt({ kind }: { kind: "hilsa" | "cells" }) {
  return (
    <div className={`research-art research-art-${kind}`} aria-hidden="true">
      {kind === "hilsa" ? (
        <svg viewBox="0 0 600 220" fill="none">
          <defs>
            <linearGradient
              id="hilsa-sheen"
              x1="145"
              y1="150"
              x2="480"
              y2="80"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#3aaf8a" stopOpacity=".16" />
              <stop offset=".56" stopColor="#6bf2b7" stopOpacity=".42" />
              <stop offset="1" stopColor="#b1f0ce" stopOpacity=".13" />
            </linearGradient>
          </defs>
          <g stroke="#63cbb0" opacity=".22">
            <ellipse cx="315" cy="113" rx="205" ry="77" />
            <ellipse cx="315" cy="113" rx="190" ry="91" strokeDasharray="2 7" />
            <path
              d="M74 113h489M316 13v194M144 61h345M136 165h366"
              strokeDasharray="4 6"
            />
          </g>
          <g
            className="research-art-subject"
            stroke="#a0f0cf"
            strokeWidth="1.7"
            strokeLinejoin="round"
          >
            <path
              d="M145 116c26-27 70-53 118-67 72-20 154 13 180 46l48-40-11 53 24 39-61-25c-47 41-124 55-197 41-40-8-76-24-101-47Z"
              fill="url(#hilsa-sheen)"
            />
            <path
              d="M243 57c17-12 44-32 66-33l35 25m-46 119c22 14 38 18 60 10l-15-13m-119-41c23 24 45 22 59 12l-29-15"
              opacity=".77"
            />
            <path
              d="M179 130c26-18 28-37 20-52m-51 37c20 1 32 4 39 7m30-12c76 12 162 9 227-9m0 12 34-4"
              opacity=".72"
            />
            <circle cx="177" cy="102" r="4" fill="#c5fae1" />
            <g strokeWidth=".7" opacity=".48">
              {Array.from({ length: 10 }, (_, index) => (
                <path
                  key={index}
                  d={`M${220 + index * 17} ${76 - Math.sin(index * 0.45) * 14}q15 23 0 55`}
                />
              ))}
              <path d="M213 91q104-32 202 8M213 144q106 36 202-21M212 102q123-25 215 4M214 131q124 27 213-17" />
            </g>
          </g>
        </svg>
      ) : (
        <svg viewBox="0 0 600 220" fill="none">
          <defs>
            <radialGradient id="cell-glow">
              <stop stopColor="#9df4b9" stopOpacity=".38" />
              <stop offset="1" stopColor="#34a96d" stopOpacity=".07" />
            </radialGradient>
          </defs>
          <g stroke="#73ce9b" opacity=".25">
            <circle cx="316" cy="111" r="98" strokeDasharray="2 6" />
            <circle cx="316" cy="111" r="77" />
            <path
              d="M71 111h470M316 14v194M104 60h404M106 163h400"
              strokeDasharray="4 6"
            />
          </g>
          <g
            className="research-art-subject"
            stroke="#a0ebae"
            strokeWidth="1.15"
          >
            {[
              [216, 75, 19],
              [249, 83, 21],
              [283, 95, 24],
              [320, 109, 27],
              [359, 122, 25],
              [394, 130, 20],
              [422, 144, 15],
              [448, 153, 12],
              [188, 64, 14],
              [170, 50, 10],
              [312, 156, 13],
              [281, 162, 8],
              [365, 60, 12],
              [409, 61, 6],
            ].map(([cx, cy, r]) => (
              <g key={cx} opacity={r > 16 ? 0.89 : 0.54}>
                <circle cx={cx} cy={cy} r={r} fill="url(#cell-glow)" />
                <circle
                  cx={cx}
                  cy={cy}
                  r={r * 0.63}
                  strokeDasharray="2 3"
                  opacity=".64"
                />
                <circle
                  cx={cx - r * 0.26}
                  cy={cy - r * 0.24}
                  r={r * 0.18}
                  fill="#a5edb489"
                  stroke="none"
                />
              </g>
            ))}
          </g>
        </svg>
      )}
    </div>
  );
}

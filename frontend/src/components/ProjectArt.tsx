"use client";

import Image from "next/image";
import { useState } from "react";
import type { Project } from "@/data/site";
import { LivePreview } from "./LivePreview";

/** Abstract illustration for each project variant (drawn on a 400×250 canvas). */
function Illustration({ art }: { art: Project["art"] }) {
  const { from, to, accent, ink, variant } = art;
  switch (variant) {
    case "dunes":
      return (
        <>
          <rect width="400" height="250" fill={accent} />
          <circle cx="270" cy="95" r="38" fill="#ffd6a3" />
          <path d="M0 150C60 120 120 110 190 135S310 120 400 110V250H0Z" fill={from} />
          <path d="M0 180C80 155 160 160 230 180S340 170 400 160V250H0Z" fill={to} />
          <path d="M0 215C90 195 170 200 260 215S350 210 400 205V250H0Z" fill={ink} opacity=".85" />
        </>
      );
    case "orbs":
      return (
        <>
          <rect width="400" height="250" fill={from} />
          <circle cx="110" cy="90" r="70" fill={to} opacity=".8" />
          <circle cx="290" cy="170" r="90" fill={accent} opacity=".7" />
          <circle cx="250" cy="70" r="26" fill={ink} opacity=".15" />
          <circle cx="150" cy="190" r="14" fill={ink} opacity=".25" />
        </>
      );
    case "grid":
      return (
        <>
          <rect width="400" height="250" fill={to} />
          <circle cx="200" cy="120" r="60" fill={accent} opacity=".55" />
          <circle cx="200" cy="120" r="34" fill={accent} />
          {Array.from({ length: 9 }, (_, i) => (
            <line key={`v${i}`} x1={200 + (i - 4) * 18} y1="160" x2={200 + (i - 4) * 90} y2="250" stroke={accent} strokeOpacity=".5" />
          ))}
          {[165, 178, 196, 222, 250].map((y) => (
            <line key={`h${y}`} x1="0" y1={y} x2="400" y2={y} stroke={accent} strokeOpacity=".4" />
          ))}
          <rect y="0" width="400" height="160" fill={from} opacity=".35" />
        </>
      );
    case "bars":
      return (
        <>
          <rect width="400" height="250" fill={from} />
          <circle cx="200" cy="250" r="120" fill={to} />
          {["#c0392b", "#e67e22", "#f1c40f", "#7a3b16"].map((c, i) => (
            <rect key={c} x={40 + i * 22} y="0" width="16" height="250" fill={c} opacity=".9" />
          ))}
          <circle cx="300" cy="80" r="30" fill={accent} />
        </>
      );
    case "waves":
      return (
        <>
          <rect width="400" height="250" fill={from} />
          <circle cx="320" cy="70" r="28" fill={accent} />
          {[0, 1, 2, 3].map((i) => (
            <path
              key={i}
              d={`M0 ${120 + i * 32}c50-26 100-26 150 0s100 26 150 0 100-26 100 0V250H0Z`}
              fill={to}
              opacity={0.35 + i * 0.2}
            />
          ))}
        </>
      );
    case "blocks":
      return (
        <>
          <rect width="400" height="250" fill={from} />
          <rect x="40" y="40" width="120" height="120" rx="60" fill={to} />
          <rect x="170" y="40" width="80" height="170" rx="12" fill={accent} />
          <rect x="260" y="100" width="100" height="110" rx="12" fill="#f4b860" />
          <circle cx="310" cy="60" r="24" fill={ink} opacity=".25" />
          <rect x="40" y="170" width="120" height="40" rx="20" fill="#7cc6b6" />
        </>
      );
  }
}

/**
 * A "browser window on a coloured stage" artwork, echoing the parallax template.
 * Inside the window: a live iframe of the site when it allows embedding, over its
 * screenshot (`project.image`), over the generated illustration.
 */
export function ProjectArt({
  project,
  className = "",
  interactive = false,
}: {
  project: Project;
  className?: string;
  /** Let visitors use the embedded site (project modal); cards keep it click-through. */
  interactive?: boolean;
}) {
  const { art } = project;
  const dark = art.variant === "grid";
  const [failed, setFailed] = useState<string | null>(null);
  const image = project.image && failed !== project.image ? project.image : undefined;
  const remote = image ? /^https?:\/\//.test(image) : false;
  const live = project.embeddable && project.previewUrl ? project.previewUrl : undefined;
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ background: `linear-gradient(140deg, ${art.from}, ${art.to})` }}
    >
      <div className="absolute inset-[9%] overflow-hidden rounded-xl bg-paper shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]">
        {image && remote ? (
          // Live screenshots come from an external service, so a plain <img> (no next/image domain config) with a fallback.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt={`${project.title} screenshot`}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(image)}
            className="absolute inset-0 size-full object-cover object-top"
          />
        ) : image ? (
          <Image
            src={image}
            alt={`${project.title} screenshot`}
            fill
            onError={() => setFailed(image)}
            className="object-cover object-top"
            sizes="(min-width: 1024px) 60vw, 100vw"
          />
        ) : (
          <svg
            viewBox="0 0 400 250"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 size-full transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
            aria-hidden
          >
            <Illustration art={art} />
          </svg>
        )}

        {live && <LivePreview src={live} title={project.title} interactive={interactive} />}

        {/* faux site chrome, only over the generated artwork */}
        {!image && !live && (
          <>
            <div
              className="absolute inset-x-0 top-0 flex items-center justify-between px-[5%] py-[3.5%] text-[clamp(6px,0.8vw,11px)]"
              style={{ color: dark ? art.ink : art.variant === "dunes" ? "#3b1a0b" : art.ink }}
            >
              <span className="font-serif font-semibold italic">{project.title}</span>
              <span className="hidden gap-[1.2em] opacity-80 sm:flex">
                <span>Work</span>
                <span>About</span>
                <span>Contact</span>
              </span>
            </div>
            <div className="absolute inset-x-[5%] bottom-[7%] flex items-center gap-[0.4em]" aria-hidden>
              <span className="h-[3px] w-[6%] rounded-full bg-white/90" />
              <span className="h-[3px] w-[2.5%] rounded-full bg-white/50" />
              <span className="h-[3px] w-[2.5%] rounded-full bg-white/50" />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

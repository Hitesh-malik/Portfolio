"use client";

import { useEffect, useRef, useState } from "react";

/** Sites are rendered at this desktop width, then scaled down to fit the card. */
const DESKTOP_WIDTH = 1440;

/**
 * A live, scaled-down iframe of a project's site.
 *
 * The iframe is only mounted while the preview is on or near the screen, so just a
 * few sites run at a time; whatever sits underneath (the screenshot) shows until it
 * has loaded. Cards use the non-interactive mode, so scrolling and clicks still reach
 * the page; the project modal passes `interactive` to let visitors use the site.
 */
export function LivePreview({ src, title, interactive = false }: { src: string; title: string; interactive?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setNear(entry.isIntersecting);
        if (!entry.isIntersecting) setLoaded(false);
      },
      { rootMargin: "50% 50% 50% 50%" },
    );
    const ro = new ResizeObserver(([entry]) => setSize({ w: entry.contentRect.width, h: entry.contentRect.height }));
    io.observe(el);
    ro.observe(el);
    return () => {
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  const scale = size && size.w > 0 ? size.w / DESKTOP_WIDTH : 0;

  return (
    <div ref={ref} className={`absolute inset-0 overflow-hidden ${interactive ? "" : "pointer-events-none"}`}>
      {near && scale > 0 && (
        <iframe
          src={src}
          title={`${title}: live preview`}
          loading="lazy"
          tabIndex={interactive ? 0 : -1}
          aria-hidden={interactive ? undefined : true}
          referrerPolicy="strict-origin-when-cross-origin"
          // No top-navigation: an embedded site cannot redirect this page.
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
          onLoad={() => setLoaded(true)}
          className={`absolute top-0 left-0 origin-top-left border-0 bg-white transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"}`}
          style={{ width: DESKTOP_WIDTH, height: size!.h / scale, transform: `scale(${scale})` }}
        />
      )}
    </div>
  );
}

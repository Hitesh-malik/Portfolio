"use client";

import { useLenis } from "lenis/react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";
import type { Project } from "@/data/site";
import { ProjectArt } from "./ProjectArt";
import { ArrowIcon, Button } from "./ui/Button";
import { EASE_OUT } from "./ui/Reveal";

export function ProjectModal({
  project,
  onClose,
  onNext,
}: {
  project: Project | null;
  onClose: () => void;
  onNext: () => void;
}) {
  const lenis = useLenis();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = project !== null;

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [open, lenis, onClose]);

  // Scroll back to top when switching to the next case study.
  useEffect(() => {
    panelRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, [project?.slug]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="modal"
          className="fixed inset-0 z-[80] flex items-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-title"
        >
          <motion.div
            className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            ref={panelRef}
            data-lenis-prevent
            className="relative h-[94svh] w-full overflow-y-auto overscroll-contain rounded-t-[2rem] bg-paper"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-paper/85 px-5 py-4 backdrop-blur md:px-10">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                Project · {project.year}
              </span>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="flex items-center gap-2 rounded-full border-2 border-ink px-4 py-1.5 text-sm transition-colors hover:bg-ink hover:text-paper"
              >
                Close
                <span aria-hidden>✕</span>
              </button>
            </div>

            <motion.article
              key={project.slug}
              className="mx-auto max-w-6xl px-5 pt-10 pb-20 md:px-10 md:pt-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.25 }}
            >
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-clay">{project.category}</p>
              <h2 id="case-title" className="mt-4 font-serif text-[clamp(2.75rem,8vw,7rem)] leading-[0.95] tracking-[-0.03em]">
                {project.title}
              </h2>
              <p className="mt-6 max-w-2xl text-lg text-muted md:text-xl">{project.summary}</p>
              {project.links?.length ? (
                <div className="mt-8 flex flex-wrap gap-3">
                  {project.links.map((l, i) => (
                    <Button key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" variant={i === 0 ? "solid" : "outline"}>
                      {l.label}
                    </Button>
                  ))}
                </div>
              ) : null}

              <ProjectArt
                project={project}
                interactive
                className="mt-12 aspect-[16/10] rounded-[1.75rem] border-2 border-ink"
              />
              {project.embeddable && project.previewUrl && (
                <p className="mt-3 font-mono text-xs uppercase tracking-[0.2em] text-muted">
                  Live preview · scroll and click inside to try it
                </p>
              )}

              <dl className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
                {project.results.map((r) => (
                  <div key={r.label} className="rounded-2xl border-2 border-ink bg-sand p-6 shadow-retro">
                    <dt className="text-sm text-muted">{r.label}</dt>
                    <dd className="mt-2 font-serif text-4xl md:text-5xl">{r.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-16 grid gap-12 md:grid-cols-12">
                <div className="md:col-span-3">
                  <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Client</h3>
                  <p className="mt-2">{project.client}</p>
                  <h3 className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-muted">Stack</h3>
                  <ul className="mt-2 space-y-1">
                    {project.services.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-10 md:col-span-8 md:col-start-5">
                  {project.challenge && (
                    <section>
                      <h3 className="font-serif text-3xl">The challenge</h3>
                      <p className="mt-3 text-lg text-ink/80">{project.challenge}</p>
                    </section>
                  )}
                  {project.solution && (
                    <section>
                      <h3 className="font-serif text-3xl">The approach</h3>
                      <p className="mt-3 text-lg text-ink/80">{project.solution}</p>
                    </section>
                  )}
                  {project.features?.length ? (
                    <section>
                      <h3 className="font-serif text-3xl">Highlights</h3>
                      <ul className="mt-4 space-y-3">
                        {project.features.map((f) => (
                          <li key={f} className="flex gap-3 text-lg text-ink/80">
                            <span aria-hidden className="mt-2.5 size-2 shrink-0 rounded-full bg-clay" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </section>
                  ) : null}
                </div>
              </div>

              <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-line pt-10 sm:flex-row sm:items-center">
                <Button
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onClose();
                    lenis?.scrollTo("#contact", { force: true, duration: 1.4 });
                  }}
                >
                  Start a similar project
                </Button>
                <button
                  type="button"
                  onClick={onNext}
                  className="group flex items-center gap-3 font-serif text-2xl"
                >
                  Next project
                  <span className="flex size-12 items-center justify-center rounded-full bg-ink text-paper transition-transform duration-500 group-hover:rotate-45">
                    <ArrowIcon />
                  </span>
                </button>
              </div>
            </motion.article>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

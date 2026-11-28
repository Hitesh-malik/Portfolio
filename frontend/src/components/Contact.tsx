"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState, type FormEvent } from "react";
import { budgets, site } from "@/data/site";
import { Button } from "./ui/Button";
import { EASE_OUT, Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";
import { SplitText } from "./ui/SplitText";

type Status = "idle" | "sending" | "sent";

const field =
  "peer w-full rounded-xl border-2 border-ink/15 bg-sand/60 px-4 pt-6 pb-2 outline-none transition-colors placeholder-transparent focus:border-ink focus:bg-paper";
const floatLabel =
  "pointer-events-none absolute top-2 left-4 text-xs text-muted transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [budget, setBudget] = useState(budgets[1]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    // TODO: wire this to the backend, e.g.
    // await fetch(`${process.env.NEXT_PUBLIC_API_URL}/contact`, { method: "POST", body: new FormData(e.currentTarget) });
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("sent");
  }

  return (
    <section id="contact" className="relative bg-sand px-5 py-24 md:px-8 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <SectionLabel index="06">Start a project</SectionLabel>
          <SplitText
            text={"Have an idea?\nLet's make it real."}
            accent={["real."]}
            className="mt-6 font-serif text-[clamp(2.6rem,6.4vw,6rem)] leading-[0.95] tracking-[-0.03em]"
          />
          <Reveal>
            <p className="mt-6 max-w-md text-muted">
              Tell us a little about your project and we&apos;ll get back within one business day
              with next steps — no pressure, no jargon.
            </p>

            <dl className="mt-12 grid gap-8 sm:grid-cols-2">
              <div>
                <dt className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Email</dt>
                <dd className="mt-2">
                  <a href={`mailto:${site.email}`} className="font-serif text-2xl underline decoration-clay decoration-2 underline-offset-4 hover:text-clay">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Phone</dt>
                <dd className="mt-2 font-serif text-2xl">{site.phone}</dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Based</dt>
                <dd className="mt-2">{site.location}</dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Follow</dt>
                <dd className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                  {site.socials.map((s) => (
                    <a key={s.label} href={s.href} className="hover:text-clay">
                      {s.label}
                    </a>
                  ))}
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-3xl border-2 border-ink bg-paper p-6 shadow-retro-lg md:p-10">
            <AnimatePresence mode="wait" initial={false}>
              {status === "sent" ? (
                <motion.div
                  key="sent"
                  className="flex min-h-[30rem] flex-col items-center justify-center text-center"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, ease: EASE_OUT }}
                >
                  <motion.span
                    className="flex size-20 items-center justify-center rounded-full bg-clay text-paper"
                    initial={{ scale: 0, rotate: -90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
                  >
                    <svg viewBox="0 0 24 24" className="size-9" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
                      <path d="M5 12.5 10 17 19 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </motion.span>
                  <h3 className="mt-8 font-serif text-4xl">Message received!</h3>
                  <p className="mt-3 max-w-sm text-muted">
                    Thanks for reaching out. We&apos;ll reply within one business day.
                  </p>
                  <button type="button" onClick={() => setStatus("idle")} className="mt-8 text-sm underline underline-offset-4">
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={onSubmit}
                  className="space-y-5"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="relative">
                      <input id="name" name="name" required placeholder="Name" autoComplete="name" className={field} />
                      <label htmlFor="name" className={floatLabel}>Your name</label>
                    </div>
                    <div className="relative">
                      <input id="email" name="email" type="email" required placeholder="Email" autoComplete="email" className={field} />
                      <label htmlFor="email" className={floatLabel}>Email address</label>
                    </div>
                  </div>
                  <div className="relative">
                    <input id="company" name="company" placeholder="Company" autoComplete="organization" className={field} />
                    <label htmlFor="company" className={floatLabel}>Company (optional)</label>
                  </div>

                  <fieldset>
                    <legend className="mb-3 text-sm text-muted">Project budget</legend>
                    <div className="flex flex-wrap gap-2">
                      {budgets.map((b) => (
                        <label
                          key={b}
                          className={`cursor-pointer rounded-full border-2 px-4 py-2 text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-clay ${
                            budget === b ? "border-ink bg-ink text-paper" : "border-ink/15 hover:border-ink"
                          }`}
                        >
                          <input
                            type="radio"
                            name="budget"
                            value={b}
                            checked={budget === b}
                            onChange={() => setBudget(b)}
                            className="sr-only"
                          />
                          {b}
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div className="relative">
                    <textarea id="message" name="message" required rows={5} placeholder="Message" className={`${field} resize-none`} />
                    <label htmlFor="message" className={floatLabel}>Tell us about your project</label>
                  </div>

                  <div className="flex flex-col-reverse items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                    <p className="text-xs text-muted">We&apos;ll never share your details.</p>
                    <Button type="submit" disabled={status === "sending"} className="disabled:opacity-60">
                      {status === "sending" ? "Sending…" : "Send message"}
                    </Button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

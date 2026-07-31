"use client";

import { useEffect, useId, useRef, useState } from "react";

function wrapLabel(label: string): string[] {
  const words = label.split(" ");
  if (words.length === 1) return [label];
  if (label.length <= 18) return [label];

  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")].filter(Boolean);
}

export function ArchitectureDiagram({
  steps,
  caption = "Simplified conceptual diagram, not a proprietary architecture.",
  label = "Process diagram",
}: {
  steps: readonly string[];
  caption?: string;
  label?: string;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const regionId = useId();
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      setCanPrev(el.scrollLeft > 4);
      setCanNext(el.scrollLeft < max - 4);
    };

    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [steps]);

  function scrollByPage(direction: -1 | 1) {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * Math.min(320, el.clientWidth * 0.8), behavior: "smooth" });
  }

  return (
    <figure className="relative w-full min-w-0">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-700">
          Scroll horizontally to view full flow
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            className="btn-neon-control inline-flex h-9 w-9 items-center justify-center rounded-full text-ink-900 disabled:cursor-not-allowed disabled:opacity-40"
            aria-controls={regionId}
            aria-label="Scroll diagram left"
            disabled={!canPrev}
            onClick={() => scrollByPage(-1)}
          >
            ←
          </button>
          <button
            type="button"
            className="btn-neon-control inline-flex h-9 w-9 items-center justify-center rounded-full text-ink-900 disabled:cursor-not-allowed disabled:opacity-40"
            aria-controls={regionId}
            aria-label="Scroll diagram right"
            disabled={!canNext}
            onClick={() => scrollByPage(1)}
          >
            →
          </button>
        </div>
      </div>

      <div
        id={regionId}
        ref={scrollerRef}
        role="region"
        aria-label={label}
        tabIndex={0}
        className="w-full max-w-full overflow-x-auto overscroll-x-contain scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:thin] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-neon [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-mist-300/80"
      >
        <ol className="flex min-w-max items-stretch gap-0 py-2">
          {steps.map((step, index) => {
            const lines = wrapLabel(step);
            return (
              <li key={step} className="flex items-center">
                <article
                  tabIndex={0}
                  className="neon-card flex h-full min-h-[104px] w-[168px] shrink-0 cursor-default flex-col justify-center rounded-[18px] px-3 py-3 text-center sm:w-[188px]"
                >
                  <p className="crystal-label mb-2 !normal-case !tracking-[0.08em] text-cyan-neon/90">
                    Step {index + 1}
                  </p>
                  <p className="text-sm font-semibold leading-snug text-ink-900">
                    {lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </p>
                </article>
                {index < steps.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="mx-2 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-cyan-neon/50 bg-white/75 text-sm font-semibold text-ink-700 shadow-[0_0_16px_rgba(88,241,255,0.25)]"
                  >
                    →
                  </span>
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>

      <figcaption className="mt-2 text-xs text-ink-700">{caption}</figcaption>
    </figure>
  );
}

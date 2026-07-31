"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { ButterflyAccent } from "@/components/crystal/ButterflyAccent";
import { CrystalButton } from "@/components/crystal/CrystalButton";
import { GlassPanel } from "@/components/crystal/GlassPanel";
import { Glint } from "@/components/crystal/Glint";
import { animatedRoles, siteConfig } from "@/lib/portfolio-data";

export function HeroCommandCenter() {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const id = window.setInterval(() => {
      setIndex((value) => (value + 1) % animatedRoles.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [reduceMotion]);

  return (
    <section className="section-frame pt-6 md:pt-10">
      <GlassPanel neon shell interactive={false} className="relative overflow-hidden p-6 md:p-10">
        <Glint />
        <div className="relative grid items-center gap-8 md:gap-10 lg:grid-cols-12 lg:grid-rows-[auto_auto]">
          {/* Intro: eyebrow → name → role → animated pill */}
          <div className="lg:col-span-7 lg:row-start-1">
            <p className="crystal-label">{siteConfig.eyebrow}</p>
            <h1 className="fluid-h1 mt-4 text-balance">{siteConfig.name}</h1>
            <p className="mt-3 text-lg font-medium text-ink-700 md:text-xl">
              {siteConfig.roleLine}
            </p>
            <div className="mt-4 min-h-[2rem] text-base font-semibold text-ink-900">
              {reduceMotion ? (
                <span>{animatedRoles.join(" · ")}</span>
              ) : (
                <AnimatePresence mode="wait">
                  <motion.span
                    key={animatedRoles[index]}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35 }}
                    className="inline-flex rounded-full border border-cyan-neon/30 bg-white/55 px-3 py-1"
                  >
                    {animatedRoles[index]}
                  </motion.span>
                </AnimatePresence>
              )}
            </div>
          </div>

          {/* Portrait: second on mobile, right column on desktop */}
          <div className="relative mx-auto w-full max-w-[260px] sm:max-w-[300px] md:max-w-sm lg:col-span-5 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:max-w-md lg:justify-self-end">
            <ButterflyAccent
              className="absolute -left-2 top-4 hidden md:block"
              size={42}
              gradientId="bf-hero-a"
            />
            <ButterflyAccent
              className="absolute -right-1 bottom-16 hidden md:block"
              size={34}
              gradientId="bf-hero-b"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-white/80 liquid-glass liquid-tint-cyan shadow-[0_24px_60px_rgba(57,100,133,0.18)]">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(88,241,255,0.28),transparent_45%),radial-gradient(circle_at_70%_80%,rgba(185,167,255,0.22),transparent_40%)]"
              />
              <Image
                src={siteConfig.portraits.avatar}
                alt="Illustrated portrait of Maham Wajid"
                width={720}
                height={900}
                priority
                sizes="(max-width: 640px) 260px, (max-width: 1024px) 320px, 420px"
                className="relative z-[1] h-full w-full object-cover object-top"
              />
            </div>
          </div>

          {/* Supporting copy + CTAs: below image on mobile, under intro on desktop */}
          <div className="lg:col-span-7 lg:row-start-2">
            <p className="fluid-lead max-w-2xl text-pretty">{siteConfig.supporting}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CrystalButton href="/work" variant="primary">
                Explore My Work
              </CrystalButton>
              <CrystalButton href="/ai-evaluation" variant="secondary">
                View AI Evaluation
              </CrystalButton>
              <CrystalButton href={siteConfig.cvPath} variant="ghost" external>
                Download CV
              </CrystalButton>
            </div>
          </div>
        </div>
      </GlassPanel>
    </section>
  );
}

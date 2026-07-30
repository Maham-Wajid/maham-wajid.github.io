"use client";

import { FormEvent, useState } from "react";
import { CrystalButton } from "@/components/crystal/CrystalButton";
import { GlassPanel } from "@/components/crystal/GlassPanel";
import { SectionFrame } from "@/components/crystal/SectionFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/lib/portfolio-data";

export function ContactPanel() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error" | "fallback">(
    "idle",
  );
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      message: String(data.get("message") ?? ""),
    };

    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await response.json()) as { ok?: boolean; error?: string; fallback?: boolean };

      if (response.ok && json.ok) {
        setStatus("success");
        setMessage("Message sent. Thank you.");
        form.reset();
        return;
      }

      if (json.fallback || response.status === 503) {
        setStatus("fallback");
        setMessage("Form delivery is not configured yet. Please use email instead.");
        return;
      }

      setStatus("error");
      setMessage(json.error ?? "Something went wrong. Please email instead.");
    } catch {
      setStatus("fallback");
      setMessage("Unable to reach the contact API. Please use email instead.");
    }
  }

  return (
    <SectionFrame id="contact">
      <GlassPanel neon className="p-6 md:p-10">
        <SectionHeading
          title="Let’s build something dependable, intelligent and useful."
          description="Reach out for engineering, AI evaluation or product-focused collaboration."
        />
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-3">
            <CrystalButton href={`mailto:${siteConfig.email}`} variant="primary" external>
              Email {siteConfig.email}
            </CrystalButton>
            <div className="flex flex-wrap gap-3">
              <CrystalButton href={siteConfig.linkedin} variant="secondary" external>
                LinkedIn
              </CrystalButton>
              <CrystalButton href={siteConfig.github} variant="secondary" external>
                GitHub
              </CrystalButton>
              <CrystalButton href={siteConfig.cvPath} variant="secondary" external>
                Download CV
              </CrystalButton>
            </div>
            <p className="text-sm text-ink-700">Location: {siteConfig.location}</p>
          </div>

          <form onSubmit={onSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="contact-name" className="mb-1 block text-sm font-semibold">
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                required
                autoComplete="name"
                className="w-full rounded-2xl border border-white/80 bg-white/70 px-4 py-3 text-ink-900 outline-none focus:border-cyan-neon/60"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="mb-1 block text-sm font-semibold">
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                className="w-full rounded-2xl border border-white/80 bg-white/70 px-4 py-3 text-ink-900 outline-none focus:border-cyan-neon/60"
              />
            </div>
            <div>
              <label htmlFor="contact-message" className="mb-1 block text-sm font-semibold">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                className="w-full rounded-2xl border border-white/80 bg-white/70 px-4 py-3 text-ink-900 outline-none focus:border-cyan-neon/60"
              />
            </div>
            <CrystalButton type="submit" variant="primary" disabled={status === "loading"}>
              {status === "loading" ? "Sending…" : "Send message"}
            </CrystalButton>
            {message ? (
              <p
                role="status"
                className={`text-sm ${status === "success" ? "text-ink-900" : "text-ink-700"}`}
              >
                {message}{" "}
                {status === "fallback" || status === "error" ? (
                  <a className="font-semibold underline" href={`mailto:${siteConfig.email}`}>
                    {siteConfig.email}
                  </a>
                ) : null}
              </p>
            ) : null}
            <p className="text-xs text-silver-400">
              Mailto always works. Optional form delivery uses environment variables when configured.
            </p>
          </form>
        </div>
      </GlassPanel>
    </SectionFrame>
  );
}

import type { ReactNode } from "react";
import { CrystalField } from "@/components/layout/CrystalField";
import { CursorGlow } from "@/components/layout/CursorGlow";
import { CrystalNavbar } from "@/components/layout/CrystalNavbar";
import { Footer } from "@/components/layout/Footer";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="crystal-shell min-h-screen">
      <CrystalField />
      <div className="crystal-noise" aria-hidden="true" />
      <CursorGlow />
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <div className="page-frame relative z-[1]">
        <CrystalNavbar />
        <main id="main-content">{children}</main>
        <Footer />
      </div>
    </div>
  );
}

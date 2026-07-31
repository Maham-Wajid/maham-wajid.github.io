"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { CrystalButton } from "@/components/crystal/CrystalButton";
import { navItems, siteConfig } from "@/lib/portfolio-data";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function CrystalNavbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 md:px-5 md:pt-4">
      <div className="glass-panel glass-panel-strong neon-edge mx-auto flex max-w-[1200px] items-center justify-between gap-3 rounded-full px-3 py-2 md:px-4">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-full px-2 py-1 transition hover:brightness-105 hover:drop-shadow-[0_0_14px_rgba(176,224,230,0.55)]"
          aria-label={`${siteConfig.name} home`}
          onClick={() => setOpen(false)}
        >
          <span className="liquid-orb flex h-9 w-9 items-center justify-center text-sm font-bold text-ink-900">
            {siteConfig.monogram}
          </span>
          <span className="hidden text-sm font-semibold text-ink-900 sm:inline">
            {siteConfig.name}
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className="nav-crystal-link"
              >
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <CrystalButton
            href={siteConfig.cvPath}
            variant="secondary"
            className="!min-h-10 !px-3 !text-sm"
            external
          >
            Download CV
          </CrystalButton>
          <button
            type="button"
            className="btn-neon-control inline-flex h-10 w-10 items-center justify-center rounded-full lg:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span aria-hidden="true" className="text-lg">
              {open ? "×" : "☰"}
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div
          id={menuId}
          className="glass-panel glass-panel-strong mt-2 rounded-[28px] p-4 lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className="nav-crystal-link nav-crystal-link--mobile"
                  onClick={() => setOpen(false)}
                >
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      ) : null}
    </header>
  );
}

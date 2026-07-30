import Link from "next/link";
import { CrystalButton } from "@/components/crystal/CrystalButton";
import { GlassPanel } from "@/components/crystal/GlassPanel";
import { SectionFrame } from "@/components/crystal/SectionFrame";

export default function NotFound() {
  return (
    <SectionFrame className="pt-16 pb-20">
      <GlassPanel className="mx-auto max-w-xl p-8 text-center">
        <p className="crystal-label">404</p>
        <h1 className="mt-3 text-3xl font-semibold">Page not found</h1>
        <p className="mt-3 text-ink-700">
          That route is not part of this crystalline interface.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <CrystalButton href="/" variant="primary">
            Home
          </CrystalButton>
          <Link href="/work" className="text-sm font-semibold underline-offset-4 hover:underline">
            Work
          </Link>
        </div>
      </GlassPanel>
    </SectionFrame>
  );
}

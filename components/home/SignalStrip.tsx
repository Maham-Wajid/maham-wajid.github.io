import { GlassPanel } from "@/components/crystal/GlassPanel";
import { SectionFrame } from "@/components/crystal/SectionFrame";
import { signalStrip } from "@/lib/portfolio-data";

export function SignalStrip() {
  return (
    <SectionFrame className="!pt-8 !pb-4">
      <GlassPanel className="grid gap-4 rounded-[28px] p-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {signalStrip.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-white/70 bg-white/45 px-3 py-4 text-center"
          >
            <p className="text-sm font-semibold text-ink-900">{item.title}</p>
            <p className="mt-1 text-xs text-ink-700">{item.detail}</p>
          </div>
        ))}
      </GlassPanel>
    </SectionFrame>
  );
}

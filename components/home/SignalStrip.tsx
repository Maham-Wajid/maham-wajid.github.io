import { GlassPanel } from "@/components/crystal/GlassPanel";
import { SectionFrame } from "@/components/crystal/SectionFrame";
import { signalStrip } from "@/lib/portfolio-data";

export function SignalStrip() {
  return (
    <SectionFrame className="!pt-8 !pb-4">
      <GlassPanel shell interactive={false} className="grid gap-4 rounded-[28px] p-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {signalStrip.map((item) => (
          <div
            key={item.title}
            className="liquid-glass rounded-2xl px-3 py-4 text-center"
          >
            <p className="relative z-[1] text-sm font-semibold text-ink-900">{item.title}</p>
            <p className="relative z-[1] mt-1 text-xs text-ink-700">{item.detail}</p>
          </div>
        ))}
      </GlassPanel>
    </SectionFrame>
  );
}

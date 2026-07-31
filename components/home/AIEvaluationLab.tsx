import { CrystalBadge } from "@/components/crystal/CrystalBadge";
import { GlassPanel } from "@/components/crystal/GlassPanel";
import { SectionFrame } from "@/components/crystal/SectionFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArchitectureDiagram } from "@/components/work/ArchitectureDiagram";
import {
  evaluationCapabilities,
  evaluationProcess,
  failureModes,
} from "@/lib/portfolio-data";

export function AIEvaluationLab() {
  return (
    <SectionFrame id="ai-evaluation">
      <SectionHeading
        eyebrow="AI Evaluation Lab"
        title="A transparent console for inspecting coding-agent behaviour."
        description="Evaluation work focuses on task design, reliability review and structured feedback, not claims of training foundation models directly."
      />
      <GlassPanel neon className="p-6 md:p-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="crystal-label">Evaluation process</p>
            <div className="mt-4">
              <ArchitectureDiagram
                steps={evaluationProcess}
                label="AI evaluation process"
                caption="Scroll sideways to read every evaluation stage in full."
              />
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {evaluationCapabilities.map((item) => (
                <CrystalBadge key={item}>{item}</CrystalBadge>
              ))}
            </div>
          </div>
          <aside className="lg:col-span-5">
            <GlassPanel strong className="rounded-[24px] p-5">
              <h3 className="text-lg font-semibold">Failure modes I examine</h3>
              <ul className="mt-4 space-y-2 text-sm text-ink-700">
                {failureModes.map((mode) => (
                  <li key={mode} className="flex gap-2">
                    <span aria-hidden="true" className="text-cyan-neon">
                      ▢
                    </span>
                    <span>{mode}</span>
                  </li>
                ))}
              </ul>
            </GlassPanel>
          </aside>
        </div>
      </GlassPanel>
    </SectionFrame>
  );
}

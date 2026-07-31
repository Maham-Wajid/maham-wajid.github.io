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
      <div className="flex w-full min-w-0 flex-col gap-6">
        <SectionHeading
          className="!mb-0"
          eyebrow="AI Evaluation Lab"
          title="A transparent console for inspecting coding-agent behaviour."
          description="Evaluation work focuses on task design, reliability review and structured feedback, not claims of training foundation models directly."
        />
        <GlassPanel shell neon className="w-full min-w-0 p-6 md:p-8">
          <p className="crystal-label">Evaluation process</p>
          <div className="mt-4 min-w-0">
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
        </GlassPanel>
        <GlassPanel className="w-full min-w-0 rounded-[24px] p-6">
          <h3 className="text-lg font-semibold">Failure modes I examine</h3>
          <ul className="mt-4 space-y-2 text-sm text-ink-700">
            {failureModes.map((mode) => (
              <li key={mode}>• {mode}</li>
            ))}
          </ul>
        </GlassPanel>
      </div>
    </SectionFrame>
  );
}

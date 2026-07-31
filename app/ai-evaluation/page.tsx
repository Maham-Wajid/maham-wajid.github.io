import Link from "next/link";
import { CrystalButton } from "@/components/crystal/CrystalButton";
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
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "AI Evaluation",
  description:
    "LLM coding-agent evaluation work by Maham Wajid: task design, failure analysis and structured technical feedback.",
  path: "/ai-evaluation",
});

export default function AIEvaluationPage() {
  return (
    <SectionFrame className="space-y-8 pt-8">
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
                  <li key={mode}>• {mode}</li>
                ))}
              </ul>
            </GlassPanel>
          </aside>
        </div>
      </GlassPanel>

      <div className="grid gap-4 lg:grid-cols-2">
        <GlassPanel className="rounded-[24px] p-6">
          <h2 className="text-xl font-semibold">Professional evidence</h2>
          <p className="mt-3 text-sm text-ink-700">
            At Turing, I designed and reviewed software-engineering tasks for AI coding agents
            across Terminal-Bench variants and delivered structured feedback on reliability,
            accuracy and instruction following.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <CrystalButton href="/work/llm-coding-agent-evaluation" variant="primary">
              Read case study
            </CrystalButton>
            <Link href="/work" className="text-sm font-semibold underline-offset-4 hover:underline">
              Browse related work
            </Link>
          </div>
        </GlassPanel>
        <GlassPanel className="rounded-[24px] p-6">
          <h2 className="text-xl font-semibold">What this page is not</h2>
          <ul className="mt-3 space-y-2 text-sm text-ink-700">
            <li>• Not a claim of foundation-model ownership or training leadership</li>
            <li>• Not a public dump of confidential evaluation tasks</li>
            <li>• Not a spectacle dashboard of unverified model scores</li>
          </ul>
        </GlassPanel>
      </div>
    </SectionFrame>
  );
}

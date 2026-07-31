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
    <SectionFrame className="pt-8 pb-12">
      <div className="flex w-full min-w-0 flex-col gap-6">
        <SectionHeading
          className="!mb-0 max-w-3xl"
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

        <div className="grid w-full min-w-0 gap-4 md:grid-cols-2 md:items-stretch">
          <GlassPanel className="flex h-full min-w-0 flex-col rounded-[24px] p-6">
            <h2 className="text-xl font-semibold">Failure modes I examine</h2>
            <ul className="mt-4 flex-1 space-y-2 text-sm text-ink-700">
              {failureModes.map((mode) => (
                <li key={mode}>• {mode}</li>
              ))}
            </ul>
          </GlassPanel>

          <GlassPanel className="flex h-full min-w-0 flex-col rounded-[24px] p-6">
            <h2 className="text-xl font-semibold">Professional evidence</h2>
            <p className="mt-3 flex-1 text-sm text-ink-700">
              At Turing, I designed and reviewed software-engineering tasks for AI coding agents
              across Terminal-Bench variants and delivered structured feedback on reliability,
              accuracy and instruction following.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <CrystalButton href="/work/llm-coding-agent-evaluation" variant="primary">
                Read case study
              </CrystalButton>
              <Link href="/work" className="text-sm font-semibold underline-offset-4 hover:underline">
                Browse related work
              </Link>
            </div>
          </GlassPanel>
        </div>

        <GlassPanel className="w-full min-w-0 rounded-[24px] p-6">
          <h2 className="text-xl font-semibold">What this page is not</h2>
          <ul className="mt-3 grid gap-2 text-sm text-ink-700 sm:grid-cols-3">
            <li>• Not a claim of foundation-model ownership or training leadership</li>
            <li>• Not a public dump of confidential evaluation tasks</li>
            <li>• Not a spectacle dashboard of unverified model scores</li>
          </ul>
        </GlassPanel>
      </div>
    </SectionFrame>
  );
}

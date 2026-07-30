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
    "LLM coding-agent evaluation work by Maham Wajid — task design, failure analysis and structured technical feedback.",
  path: "/ai-evaluation",
});

export default function AIEvaluationPage() {
  return (
    <SectionFrame className="space-y-8 pt-8">
      <SectionHeading
        eyebrow="AI Evaluation"
        title="Evaluating intelligent systems with engineering judgment."
        description="This page expands the evaluation lab: task design, behaviour inspection and evidence-based feedback for coding agents. It does not claim direct foundation-model training ownership."
      />

      <GlassPanel neon className="p-6 md:p-8">
        <h2 className="text-xl font-semibold">Evaluation console</h2>
        <div className="mt-4">
          <ArchitectureDiagram steps={evaluationProcess} />
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {evaluationCapabilities.map((item) => (
            <CrystalBadge key={item}>{item}</CrystalBadge>
          ))}
        </div>
      </GlassPanel>

      <div className="grid gap-4 lg:grid-cols-2">
        <GlassPanel className="rounded-[24px] p-6">
          <h2 className="text-xl font-semibold">Failure modes I examine</h2>
          <ul className="mt-4 space-y-2 text-sm text-ink-700">
            {failureModes.map((mode) => (
              <li key={mode}>• {mode}</li>
            ))}
          </ul>
        </GlassPanel>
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
      </div>
    </SectionFrame>
  );
}

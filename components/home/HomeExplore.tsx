import Link from "next/link";
import { GlassPanel } from "@/components/crystal/GlassPanel";
import { SectionFrame } from "@/components/crystal/SectionFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";

const destinations = [
  {
    href: "/work",
    label: "Work",
    title: "Case studies & systems",
    detail: "Backend architecture, full-stack products and filterable project index.",
  },
  {
    href: "/ai-evaluation",
    label: "AI Evaluation",
    title: "Coding-agent evaluation lab",
    detail: "Terminal-Bench task design, failure modes and structured feedback.",
  },
  {
    href: "/lab",
    label: "Lab",
    title: "Open source & experiments",
    detail: "Public repositories, ML labs and interface prototypes.",
  },
  {
    href: "/research",
    label: "Research",
    title: "Product, HCI & interests",
    detail: "Human-centred product thinking and carefully labelled research themes.",
  },
  {
    href: "/about",
    label: "About",
    title: "Experience & recommendations",
    detail: "Career story, timeline, education, certifications and LinkedIn reviews.",
  },
  {
    href: "/contact",
    label: "Contact",
    title: "Start a conversation",
    detail: "Roles, collaborations and evaluation-related opportunities.",
  },
] as const;

export function HomeExplore() {
  return (
    <SectionFrame id="explore">
      <SectionHeading
        eyebrow="Explore"
        title="Deeper pages, clearer focus."
        description="The homepage stays light. Experience, certifications, recommendations, evaluation detail and labs live on dedicated routes."
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {destinations.map((item) => (
          <Link key={item.href} href={item.href} className="group block h-full">
            <GlassPanel
              neon
              className="h-full rounded-[24px] p-5 transition group-hover:bg-white/75"
            >
              <p className="crystal-label">{item.label}</p>
              <h3 className="mt-3 text-xl font-semibold text-ink-900">{item.title}</h3>
              <p className="mt-2 text-sm text-ink-700">{item.detail}</p>
              <p className="mt-4 text-sm font-semibold text-ink-900 underline-offset-4 group-hover:underline">
                Open {item.label.toLowerCase()} →
              </p>
            </GlassPanel>
          </Link>
        ))}
      </div>
    </SectionFrame>
  );
}

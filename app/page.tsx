import { AIEvaluationLab } from "@/components/home/AIEvaluationLab";
import { ContactPanel } from "@/components/home/ContactPanel";
import { EducationRecognition } from "@/components/home/EducationRecognition";
import { ExperienceTimeline } from "@/components/home/ExperienceTimeline";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { GitHubSection } from "@/components/home/GitHubSection";
import { HeroCommandCenter } from "@/components/home/HeroCommandCenter";
import { OpenSourceLabs } from "@/components/home/OpenSourceLabs";
import { ProductHCISection } from "@/components/home/ProductHCISection";
import { ResponsibleEngineering } from "@/components/home/ResponsibleEngineering";
import { RoleLensSwitcher } from "@/components/home/RoleLensSwitcher";
import { SignalStrip } from "@/components/home/SignalStrip";
import { SystemsArchitecture } from "@/components/home/SystemsArchitecture";

export default function HomePage() {
  return (
    <>
      <HeroCommandCenter />
      <SignalStrip />
      <RoleLensSwitcher />
      <FeaturedWork />
      <AIEvaluationLab />
      <SystemsArchitecture />
      <ProductHCISection />
      <ResponsibleEngineering />
      <ExperienceTimeline />
      <EducationRecognition />
      <OpenSourceLabs />
      <GitHubSection />
      <ContactPanel />
    </>
  );
}

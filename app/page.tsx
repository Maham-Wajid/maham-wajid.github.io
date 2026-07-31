import { HeroCommandCenter } from "@/components/home/HeroCommandCenter";
import { HomeExplore } from "@/components/home/HomeExplore";
import { RoleLensSwitcher } from "@/components/home/RoleLensSwitcher";
import { SignalStrip } from "@/components/home/SignalStrip";

export default function HomePage() {
  return (
    <>
      <HeroCommandCenter />
      <SignalStrip />
      <RoleLensSwitcher />
      <HomeExplore />
    </>
  );
}

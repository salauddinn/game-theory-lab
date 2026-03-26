import { HeroIntro } from "@/components/home/HeroIntro";
import { MiniDemoStrip } from "@/components/home/MiniDemoStrip";
import { PrisonersDilemmaGame } from "@/components/home/PrisonersDilemmaGame";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-10 px-6 py-10">
      <HeroIntro />
      <PrisonersDilemmaGame />
      <MiniDemoStrip />
    </main>
  );
}

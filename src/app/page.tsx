import { HeroIntro } from "@/components/home/HeroIntro";
import { MiniDemoStrip } from "@/components/home/MiniDemoStrip";
import { PrisonersDilemmaGame } from "@/components/home/PrisonersDilemmaGame";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col gap-8 px-6 py-6">
      <HeroIntro />
      <PrisonersDilemmaGame />
      <MiniDemoStrip />
    </main>
  );
}

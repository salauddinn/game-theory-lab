import Link from "next/link";
import { HeroIntro } from "@/components/home/HeroIntro";
import { MiniDemoStrip } from "@/components/home/MiniDemoStrip";
import { PrisonersDilemmaGame } from "@/components/home/PrisonersDilemmaGame";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-8 px-6 py-6">
      <HeroIntro />
      <div className="flex gap-4">
        <Link href="/missions/trust-fall" className="rounded-xl bg-primary px-5 py-3 font-bold text-white">
          Start Mission 1
        </Link>
        <Link href="/missions" className="rounded-xl border border-[var(--glass-border)] px-5 py-3 font-bold">
          Jump to Mission Map
        </Link>
      </div>
      <PrisonersDilemmaGame />
      <MiniDemoStrip />
    </main>
  );
}

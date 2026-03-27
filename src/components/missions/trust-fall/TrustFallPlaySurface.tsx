"use client";

import Link from "next/link";
import { PrisonersDilemmaGame } from "@/components/home/PrisonersDilemmaGame";

type Props = { onComplete?: (summary: string) => void };

export function TrustFallPlaySurface({ onComplete }: Props) {
  return (
    <div className="space-y-4">
      <PrisonersDilemmaGame onRoundComplete={onComplete} />
      <Link href="/missions/shared-well" className="text-sm font-semibold text-tertiary">
        Advance to Mission 2
      </Link>
    </div>
  );
}

"use client";

import Link from "next/link";
import { PrisonersDilemmaGame } from "@/components/home/PrisonersDilemmaGame";

export function TrustFallPlaySurface() {
  return (
    <div className="space-y-4">
      <PrisonersDilemmaGame />
      <Link href="/missions/shared-well" className="text-sm font-semibold text-tertiary">
        Advance to Mission 2
      </Link>
    </div>
  );
}

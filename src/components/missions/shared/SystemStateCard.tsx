import { ReactNode } from "react";

export function SystemStateCard({
  label,
  value,
  detail,
}: {
  label: string;
  value: ReactNode;
  detail?: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-4">
      <p className="text-xs uppercase tracking-[0.2em] text-tertiary">{label}</p>
      <div className="mt-2 text-2xl font-extrabold text-primary">{value}</div>
      {detail ? <div className="mt-2 text-sm text-[var(--text-muted)]">{detail}</div> : null}
    </div>
  );
}

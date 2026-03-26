import { ReactNode } from "react";

export function MissionPanel({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-6 backdrop-blur">
      <h2 className="text-xl font-bold text-primary">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

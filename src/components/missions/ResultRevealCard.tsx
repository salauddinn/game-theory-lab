export function ResultRevealCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="animate-result-pop rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-5">
      {children}
    </div>
  );
}

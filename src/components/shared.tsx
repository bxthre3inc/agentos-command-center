// Shared UI components for AgentOS Command Center

export function StatusDot({ ok, warn }: { ok?: boolean; warn?: boolean }) {
  if (ok) return <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 mr-2" />;
  if (warn) return <span className="inline-block w-2 h-2 rounded-full bg-amber-500 mr-2" />;
  return <span className="inline-block w-2 h-2 rounded-full bg-red-500 mr-2" />;
}

export function TierBadge({ tier }: { tier: string }) {
  const cls = tier === "T0" ? "bg-emerald-900 text-emerald-300"
    : tier === "T1" ? "bg-amber-900 text-amber-300"
    : "bg-red-900 text-red-300";
  return <span className={`text-xs px-1.5 py-0.5 rounded font-mono ${cls}`}>{tier}</span>;
}

export function StatCard({ label, value, color }: { label: string; value: string | number; color: string }) {
  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded px-4 py-3">
      <div className="text-2xl font-bold font-mono" style={{ color }}>{value}</div>
      <div className="text-xs text-zinc-500 uppercase tracking-wider mt-0.5">{label}</div>
    </div>
  );
}

export function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="px-6 pt-6 pb-4 border-b border-zinc-800">
      {subtitle && <div className="text-xs text-emerald-500 uppercase tracking-widest">{subtitle}</div>}
      <div className="text-2xl font-bold text-white mt-0.5">{title}</div>
    </div>
  );
}

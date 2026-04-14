import { SectionHeader, StatCard } from "./shared";

const grants = [
  { name: "ARPA-E OPEN 2026", agency: "DOE / ARPA-E", deadline: "2026-05-01", status: "P1", amount: "$1M–$2.5M", days: 17 },
  { name: "CIG Colorado", agency: "USDA NRCS", deadline: "2026-05-31", status: "P2", amount: "$250K", days: 47 },
  { name: "USDA SBIR Phase 1", agency: "USDA", deadline: "2026-06-15", status: "P2", amount: "$175K", days: 62 },
  { name: "EPA Small Business", agency: "EPA", deadline: "2026-07-31", status: "P3", amount: "$100K", days: 108 },
  { name: "NSF S-STEM", agency: "NSF", deadline: "2026-09-30", status: "P3", amount: "$500K", days: 169 },
];

export function GrantsTab() {
  return (
    <div>
      <SectionHeader title="Grants Pipeline" subtitle="Bxthre3 · 5 Active Opportunities" />
      <div className="grid grid-cols-5 gap-4 px-6 py-5">
        <StatCard label="Active Grants" value={grants.length} color="#10b981" />
        <StatCard label="P1 Active" value="1" color="#ef4444" />
        <StatCard label="Total Pipeline" value="$2.5M" color="#a855f7" />
        <StatCard label="Due &lt;30d" value="1" color="#ef4444" />
        <StatCard label="Submitted YTD" value="0" color="#6b7280" />
      </div>
      <div className="px-6 pb-5">
        <div className="space-y-3">
          {grants.map(g => (
            <div key={g.name} className={`bg-zinc-950 border rounded p-4 ${g.status === "P1" ? "border-red-900" : "border-zinc-800"}`}>
              <div className="flex items-center justify-between mb-2">
                <div>
                  <div className="text-white font-bold text-sm">{g.name}</div>
                  <div className="text-xs text-zinc-500">{g.agency}</div>
                </div>
                <div className="text-right">
                  <div className="text-white font-mono font-bold">{g.amount}</div>
                  <div className={`text-xs px-2 py-0.5 rounded font-mono inline-block mt-1 ${g.status === "P1" ? "bg-red-900 text-red-300" : g.status === "P2" ? "bg-amber-900 text-amber-300" : "bg-zinc-800 text-zinc-400"}`}>
                    {g.status}
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-zinc-800 pt-2 mt-2">
                <div className="text-xs text-zinc-500">Deadline: {g.deadline}</div>
                <div className={`text-xs font-mono ${g.days < 30 ? "text-red-400" : g.days < 60 ? "text-amber-400" : "text-zinc-500"}`}>
                  {g.days}d left
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

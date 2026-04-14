import { SectionHeader, StatCard } from "./shared";

export function Irrig8Tab() {
  return (
    <div>
      <SectionHeader title="Irrig8" subtitle="Precision Agriculture OS · San Luis Valley, CO" />
      <div className="grid grid-cols-4 gap-4 px-6 py-5">
        <StatCard label="Active Pivots" value="—" color="#10b981" />
        <StatCard label="Water Applied" value="—" color="#3b82f6" />
        <StatCard label="Yield Index" value="—" color="#10b981" />
        <StatCard label="Sensors Online" value="—" color="#f59e0b" />
      </div>
      <div className="px-6 pb-5">
        <div className="text-xs text-zinc-500 uppercase tracking-widest mb-3">Resource Audit Trail</div>
        <div className="bg-zinc-950 border border-zinc-800 rounded p-6 text-center text-zinc-600 text-sm">
          Irrig8 sensor suite — connect to live field data via satellite + ground sensor APIs
        </div>
      </div>
      <div className="px-6 pb-5">
        <div className="text-xs text-zinc-500 uppercase tracking-widest mb-3">Water Court Evidence</div>
        <div className="bg-zinc-950 border border-amber-900 rounded p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white text-sm font-bold">June 29, 2026 Hearing</span>
            <span className="text-xs text-red-400 font-mono">75 days</span>
          </div>
          <div className="text-xs text-zinc-500">Evidence preparation ongoing · ARD team</div>
        </div>
      </div>
      <div className="px-6 pb-5">
        <div className="text-xs text-zinc-500 uppercase tracking-widest mb-3">Recent Field Events</div>
        <div className="space-y-2">
          {[
            { ts: "2026-04-14 08:00 MT", event: "Satellite pass — S. SLV quadrant", status: "ok" },
            { ts: "2026-04-13 16:30 MT", event: "Sensor 04 offline — pivot 3", status: "warn" },
            { ts: "2026-04-13 06:15 MT", event: "Water schedule executed — 14.2 acre-ft", status: "ok" },
          ].map((e, i) => (
            <div key={i} className="flex items-center justify-between bg-zinc-950 border border-zinc-800 rounded px-4 py-2 text-xs">
              <div className="flex items-center gap-2">
                <span className={`w-1.5 h-1.5 rounded-full ${e.status === "ok" ? "bg-emerald-500" : "bg-amber-500"}`} />
                <span className="text-zinc-400">{e.event}</span>
              </div>
              <span className="text-zinc-600">{e.ts}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

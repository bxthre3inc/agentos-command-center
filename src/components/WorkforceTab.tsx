import { useState, useEffect } from "react";
import { StatCard, SectionHeader, StatusDot, TierBadge } from "./shared";
import { agenticStatus, agenticStarting5 } from "../lib/api";

export function WorkforceTab() {
  const [stats, setStats] = useState<any>(null);
  const [starting5, setStarting5] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    agenticStatus().then(d => { setStats(d); setLoading(false); });
    agenticStarting5().then(d => { if (d) setStarting5(d); });
  }, []);

  if (loading) return <div className="p-6 text-zinc-500 text-sm">Loading workforce data...</div>;

  const agents = stats?.agents || [];
  const running = agents.filter((a: any) => a.status === "running").length;
  const idle = agents.filter((a: any) => a.status === "idle").length;
  const errors = agents.filter((a: any) => a.status === "error").length;

  return (
    <div>
      <SectionHeader title="Agent Workforce" subtitle="19 Agents · All Running States" />
      <div className="grid grid-cols-4 gap-4 px-6 py-5">
        <StatCard label="Total Agents" value={stats?.agentCount ?? "—"} color="#10b981" />
        <StatCard label="Running" value={running} color="#22c55e" />
        <StatCard label="Idle" value={idle} color="#f59e0b" />
        <StatCard label="Errors" value={errors} color="#ef4444" />
      </div>

      <div className="px-6 pb-5">
        <div className="text-xs text-zinc-500 uppercase tracking-widest mb-3">Agent Roster</div>
        <div className="space-y-1">
          {agents.slice(0, 19).map((a: any) => (
            <div key={a.id} className="flex items-center justify-between bg-zinc-950 border border-zinc-800 rounded px-4 py-2">
              <div className="flex items-center gap-3">
                <StatusDot ok={a.status === "running"} warn={a.status === "idle"} />
                <span className="font-mono text-white text-sm">{a.name}</span>
                <span className="text-xs text-zinc-500">{a.role || "agent"}</span>
              </div>
              <div className="flex items-center gap-2">
                {a.tier && <TierBadge tier={a.tier} />}
                <span className="text-xs text-zinc-500">{a.status}</span>
              </div>
            </div>
          ))}
          {agents.length === 0 && (
            <div className="text-sm text-zinc-700 italic bg-zinc-950 border border-zinc-800 rounded p-6 text-center">
              Connect /api/agentic/agents for live roster
            </div>
          )}
        </div>
      </div>

      {starting5.length > 0 && (
        <div className="px-6 pb-5">
          <div className="text-xs text-zinc-500 uppercase tracking-widest mb-3">Starting 5 · Workflow Archetypes</div>
          <div className="grid grid-cols-5 gap-3">
            {starting5.map((s: any, i: number) => (
              <div key={i} className="bg-zinc-950 border border-zinc-800 rounded p-3 text-center">
                <div className="text-xs text-emerald-500 font-mono mb-1">#{i + 1}</div>
                <div className="text-sm font-bold text-white">{s.name || s.workflow || "Agent"}</div>
                <div className="text-xs text-zinc-500 mt-1">{s.description || s.role || ""}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

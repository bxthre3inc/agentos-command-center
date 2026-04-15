import { useState, useEffect } from "react";
import { SectionHeader, StatusDot, useGatewayData } from "./shared";

export default function Overview() {
  const { data, loading, error } = useGatewayData();

  if (loading) return <div className="text-gray-400 p-4">Loading...</div>;
  if (error) return <div className="text-red-400 p-4">Error: {error}</div>;
  if (!data) return null;

  const { tools, agents, subsidiaries, grants, runtime, mesh } = data;

  const totalSubs = subsidiaries.count ?? 0;
  const healthySubs = (subsidiaries.subsidiaries ?? []).filter((s: any) => s.health >= 80).length;
  const activeGrants = (grants.grants ?? []).filter((g: any) => g.status === "active" || g.status === "pending").length;
  const pendingHITL = data.chairman?.pending ?? 0;

  return (
    <div className="space-y-6 p-4">
      <SectionHeader
        title="Business Command"
        subtitle="Bxthre3 Inc — real-time operational overview"
      />

      {/* Stat row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard label="Subsidiaries" value={totalSubs} sub={`${healthySubs} healthy`} color="blue" />
        <StatCard label="Agents Active" value={agents.count ?? 0} sub={runtime.status ?? "idle"} color="green" />
        <StatCard label="Tools Available" value={tools.count ?? 0} sub="T0/T1/T2 tiered" color="purple" />
        <StatCard label="Pending HITL" value={pendingHITL} sub="awaiting approval" color={pendingHITL > 0 ? "yellow" : "gray"} />
      </div>

      {/* Subsidiaries */}
      <div>
        <SectionHeader title="Subsidiaries" />
        <div className="space-y-2">
          {(subsidiaries.subsidiaries ?? []).map((s: any) => (
            <div key={s.name} className="bg-zinc-800 rounded p-3 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-medium text-white">{s.name}</span>
                  <StatusDot status={s.health >= 80 ? "active" : "warning"} />
                </div>
                <div className="text-xs text-gray-400">{s.sector}</div>
              </div>
              <div className="text-right">
                <div className="text-sm font-mono text-white">{s.health}%</div>
                <div className="text-xs text-gray-400">{s.status}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Grants */}
      <div>
        <SectionHeader title="Grants Pipeline" subtitle={`${activeGrants} active/pending`} />
        <div className="space-y-2">
          {(grants.grants ?? []).map((g: any) => (
            <div key={g.name} className="bg-zinc-800 rounded p-3 flex items-center justify-between">
              <div>
                <div className="font-medium text-white">{g.name}</div>
                <div className="text-xs text-gray-400">{g.agency} — {g.amount}</div>
              </div>
              <StatusBadge status={g.status} />
            </div>
          ))}
        </div>
      </div>

      {/* Runtime */}
      <div>
        <SectionHeader title="Agent Runtime" />
        <div className="bg-zinc-800 rounded p-3">
          <div className="flex items-center gap-3">
            <StatusDot status={runtime.status === "idle" ? "ok" : "warning"} />
            <span className="text-white font-mono">{runtime.model}</span>
            <span className="text-gray-400 text-sm">— {runtime.status}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, sub, color }: { label: string; value: number | string; sub?: string; color: string }) {
  const colors: Record<string, string> = {
    blue: "border-blue-600 bg-blue-950 text-blue-300",
    green: "border-green-600 bg-green-950 text-green-300",
    purple: "border-purple-600 bg-purple-950 text-purple-300",
    yellow: "border-yellow-600 bg-yellow-950 text-yellow-300",
    gray: "border-gray-600 bg-zinc-800 text-gray-300",
  };
  return (
    <div className={`rounded border ${colors[color]} p-3`}>
      <div className="text-2xl font-bold font-mono">{value}</div>
      <div className="text-xs font-medium">{label}</div>
      {sub && <div className="text-xs text-gray-400 mt-1">{sub}</div>}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const cls = status === "active" || status === "APPROVED"
    ? "bg-green-900 text-green-300"
    : status === "pending"
    ? "bg-yellow-900 text-yellow-300"
    : "bg-zinc-700 text-gray-300";
  return <span className={`px-2 py-0.5 text-xs rounded ${cls}`}>{status}</span>;
}

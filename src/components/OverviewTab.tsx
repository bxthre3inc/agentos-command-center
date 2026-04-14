import { useState, useEffect } from "react";
import { StatCard, StatusDot } from "./shared";
import { agenticStatus, agenticWorkqueue, chairmanPending, routeIntent } from "../lib/api";

const ventures = [
  { name: "Irrig8", equity: "100%", stage: "Operating", next: "ARPA-E draft", sub: "AgentOS · AgriOS" },
  { name: "Valley Players Club", equity: "80%", stage: "Pre-launch", next: "Studio build", sub: "Gaming Studio" },
  { name: "ARD", equity: "100%", stage: "R&D", next: "Patent filings", sub: "Autonomous Research" },
  { name: "RAIN", equity: "100%", stage: "Standby", next: "Water court prep", sub: "Rain Analytics Inc." },
  { name: "Trenchbabys LLC", equity: "51%", stage: "Dormant", next: "TBD", sub: "Subsurface Tech" },
  { name: "Build-A-Biz", equity: "—", stage: "SBA Phase 1", next: "Application", sub: "SBA Program" },
];

export function OverviewTab() {
  const [stats, setStats] = useState<any>(null);
  const [queue, setQueue] = useState<any[]>([]);
  const [pendingT2, setPendingT2] = useState<any[]>([]);
  const [intent, setIntent] = useState("");
  const [sending, setSending] = useState(false);
  const [reply, setReply] = useState<any>(null);
  const [now, setNow] = useState("");

  useEffect(() => {
    const tick = () => setNow(new Date().toLocaleTimeString("en-US", { timeZone: "America/Denver" }));
    tick();
    const id = setInterval(tick, 1000);
    agenticStatus().then(setStats);
    agenticWorkqueue().then(d => { if (d?.items) setQueue(d.items); });
    chairmanPending().then(d => { if (d?.items) setPendingT2(d.items); });
    return () => clearInterval(id);
  }, []);

  const sendIntent = async () => {
    if (!intent.trim() || sending) return;
    setSending(true);
    const d = await routeIntent(intent.trim());
    setReply(d);
    setSending(false);
  };

  return (
    <div>
      <div className="flex items-center justify-between px-6 pt-6 pb-2">
        <div>
          <div className="text-xs text-emerald-500 uppercase tracking-widest">MT · Monte Vista, CO</div>
          <div className="text-3xl font-bold font-mono text-white mt-1">{now}</div>
        </div>
        <div className="text-right text-xs text-zinc-500">
          <div>{new Date().toLocaleDateString("en-US", { timeZone: "America/Denver", weekday: "long", month: "long", day: "numeric", year: "numeric" })}</div>
          <div className="text-zinc-700 mt-1">AGENTOS · Bxthre3 Inc</div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 px-6 py-5">
        <StatCard label="Active Agents" value={stats?.agentCount ?? "—"} color="#10b981" />
        <StatCard label="Queue Items" value={queue.length} color="#f59e0b" />
        <StatCard label="T2 Pending" value={pendingT2.length} color={pendingT2.length > 0 ? "#ef4444" : "#10b981"} />
        <StatCard label="P1 Escalations" value="1" color="#ef4444" />
      </div>

      <div className="px-6 pb-5">
        <div className="text-xs text-zinc-500 uppercase tracking-widest mb-3">Portfolio Companies</div>
        <div className="grid grid-cols-3 gap-3">
          {ventures.map(v => (
            <div key={v.name} className="bg-zinc-950 border border-zinc-800 rounded p-4">
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-white">{v.name}</span>
                <StatusDot ok={v.stage === "Operating" || v.stage === "Pre-launch"} />
              </div>
              <div className="text-xs text-emerald-500 mb-1">{v.sub}</div>
              <div className="text-xs text-zinc-500">{v.equity} equity · {v.stage}</div>
              <div className="text-xs text-zinc-600 mt-1">Next: {v.next}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-zinc-800 px-6 py-4">
        <div className="text-xs text-zinc-500 uppercase tracking-widest mb-2">Broadcast Intent to Workforce</div>
        <div className="flex gap-2">
          <input
            className="flex-1 bg-zinc-950 border border-zinc-800 rounded px-3 py-2 text-sm placeholder-zinc-700 focus:outline-none focus:border-emerald-600"
            placeholder="e.g. prioritize ARPA-E draft tonight"
            value={intent}
            onChange={e => setIntent(e.target.value)}
            onKeyDown={e => e.key === "Enter" && sendIntent()}
          />
          <button onClick={sendIntent} disabled={sending}
            className="bg-emerald-700 hover:bg-emerald-600 disabled:opacity-50 px-6 rounded text-sm font-bold transition-colors">
            {sending ? "..." : "SEND"}
          </button>
        </div>
        {reply && (
          <div className="mt-3 bg-zinc-950 border border-zinc-800 rounded p-3">
            <div className="text-xs text-emerald-500 uppercase tracking-widest mb-2">IER Decision</div>
            <pre className="text-xs text-emerald-400 whitespace-pre-wrap overflow-x-auto">
              {JSON.stringify(reply, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}

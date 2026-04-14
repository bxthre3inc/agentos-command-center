import { useState, useEffect } from "react";
import { StatCard, SectionHeader, TierBadge } from "./shared";
import { chairmanPending, chairmanApprove, chairmanDeny } from "../lib/api";

export function ChairmanTab() {
  const [pending, setPending] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [approving, setApproving] = useState<string | null>(null);

  const load = () => {
    chairmanPending().then(d => { setPending(d?.items || []); setLoading(false); });
  };

  useEffect(() => { load(); }, []);

  const handleApprove = async (enqueued_id: string) => {
    setApproving(enqueued_id);
    await chairmanApprove(enqueued_id, "Approved via Command Center");
    setApproving(null);
    load();
  };

  const handleDeny = async (enqueued_id: string) => {
    setApproving(enqueued_id);
    await chairmanDeny(enqueued_id, "Denied via Command Center");
    setApproving(null);
    load();
  };

  if (loading) return <div className="p-6 text-zinc-500 text-sm">Loading queue...</div>;

  return (
    <div>
      <SectionHeader title="Chairman Queue" subtitle="T2 HITL — Human-in-the-Loop Approvals" />
      <div className="grid grid-cols-3 gap-4 px-6 py-5">
        <StatCard label="Pending" value={pending.length} color={pending.length > 0 ? "#ef4444" : "#10b981"} />
        <StatCard label="Approved (sess)" value="—" color="#10b981" />
        <StatCard label="Denied (sess)" value="—" color="#6b7280" />
      </div>

      <div className="px-6 pb-6">
        {pending.length === 0 && (
          <div className="text-sm text-zinc-700 italic bg-zinc-950 border border-zinc-800 rounded p-8 text-center">
            No pending approvals — Chairman queue is clear
          </div>
        )}
        {pending.map((item: any) => (
          <div key={item.enqueued_id} className="bg-zinc-950 border border-red-900 rounded p-5 mb-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <TierBadge tier="T2" />
                <span className="font-mono text-white font-bold">{item.tool}</span>
              </div>
              <span className="text-xs text-zinc-500">{item.requested_at || "—"}</span>
            </div>
            <div className="bg-black rounded p-3 mb-4">
              <pre className="text-xs text-zinc-400 whitespace-pre-wrap overflow-x-auto">
                {JSON.stringify(item.params || item.arguments || {}, null, 2)}
              </pre>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => handleApprove(item.enqueued_id)}
                disabled={approving === item.enqueued_id}
                className="flex-1 bg-emerald-700 hover:bg-emerald-600 disabled:opacity-50 text-white text-sm py-2.5 rounded font-bold transition-colors">
                {approving === item.enqueued_id ? "..." : "APPROVE"}
              </button>
              <button
                onClick={() => handleDeny(item.enqueued_id)}
                disabled={approving === item.enqueued_id}
                className="flex-1 bg-zinc-800 hover:bg-zinc-700 disabled:opacity-50 text-white text-sm py-2.5 rounded transition-colors">
                DENY
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

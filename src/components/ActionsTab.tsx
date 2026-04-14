import { useState } from "react";
import { SectionHeader } from "./shared";

export function ActionsTab() {
  const [intent, setIntent] = useState("");
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [lastAction, setLastAction] = useState("");

  const quickActions = [
    { label: "Prioritize ARPA-E Draft", action: "set priority ARPA-E OPEN 2026 high" },
    { label: "Sync All Integrations", action: "sync integrations" },
    { label: "Run Agent Health Check", action: "agent health check all" },
    { label: "Refresh IER Router", action: "reload ier router" },
    { label: "Export Grants Status", action: "export grants pipeline" },
    { label: "Trigger Water Court Prep", action: "prepare water court evidence" },
  ];

  const handleQuick = async (action: string) => {
    setIntent(action);
    setLastAction(action);
    setSending(true);
    try {
      const r = await fetch("https://brodiblanco.zo.space/api/agentic/route", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ intent: action }),
      });
      const d = await r.json();
      setResult(d);
    } catch (e) {
      setResult({ error: String(e) });
    }
    setSending(false);
  };

  const handleSend = async () => {
    if (!intent.trim()) return;
    setLastAction(intent);
    setSending(true);
    try {
      const r = await fetch("https://brodiblanco.zo.space/api/agentic/route", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ intent: intent.trim() }),
      });
      const d = await r.json();
      setResult(d);
    } catch (e) {
      setResult({ error: String(e) });
    }
    setSending(false);
  };

  return (
    <div>
      <SectionHeader title="Quick Actions" subtitle="Broadcast Intent · Agent Control · System Commands" />
      <div className="px-6 py-5">
        <div className="text-xs text-zinc-500 uppercase tracking-widest mb-3">Quick Commands</div>
        <div className="grid grid-cols-3 gap-3 mb-6">
          {quickActions.map(qa => (
            <button
              key={qa.label}
              onClick={() => handleQuick(qa.action)}
              className="bg-zinc-950 border border-zinc-800 hover:border-emerald-700 rounded p-4 text-left transition-colors"
            >
              <div className="text-white text-sm font-medium">{qa.label}</div>
              <div className="text-xs text-zinc-600 mt-1 font-mono">{qa.action}</div>
            </button>
          ))}
        </div>

        <div className="text-xs text-zinc-500 uppercase tracking-widest mb-3">Custom Intent</div>
        <div className="bg-zinc-950 border border-zinc-800 rounded p-4">
          <textarea
            className="w-full bg-black border border-zinc-800 rounded px-3 py-2 text-sm text-white placeholder-zinc-700 focus:outline-none focus:border-emerald-600 resize-none"
            rows={4}
            placeholder="Enter any intent for the AgentOS workforce..."
            value={intent}
            onChange={e => setIntent(e.target.value)}
          />
          <div className="flex items-center justify-between mt-3">
            <div className="text-xs text-zinc-600">
              {lastAction && <span>Last: <span className="text-zinc-400 font-mono">{lastAction.slice(0, 50)}{lastAction.length > 50 ? "..." : ""}</span></span>}
            </div>
            <button
              onClick={handleSend}
              disabled={sending || !intent.trim()}
              className="bg-emerald-700 hover:bg-emerald-600 disabled:opacity-50 text-white text-sm py-2 px-6 rounded font-bold transition-colors"
            >
              {sending ? "Sending..." : "EXECUTE"}
            </button>
          </div>
        </div>

        {result && (
          <div className="mt-4 bg-black border border-zinc-800 rounded p-4">
            <div className="text-xs text-emerald-500 uppercase tracking-widest mb-3">Result</div>
            <pre className="text-xs text-emerald-400 whitespace-pre-wrap overflow-x-auto">
              {JSON.stringify(result, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}

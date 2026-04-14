import { SectionHeader, StatusDot } from "./shared";

const integrations = [
  { name: "Linear", status: "connected", icon: "L", desc: "Task management" },
  { name: "Notion", status: "connected", icon: "N", desc: "Knowledge base" },
  { name: "Airtable", status: "connected", icon: "A", desc: "Data tables" },
  { name: "Gmail", status: "connected", icon: "G", desc: "Email triage" },
  { name: "Spotify", status: "connected", icon: "S", desc: "Audio" },
  { name: "Dropbox", status: "connected", icon: "D", desc: "File storage" },
  { name: "GitHub", status: "pending", icon: "GH", desc: "Code + PRs" },
  { name: "Stripe", status: "partial", icon: "$", desc: "Payments" },
];

export function IntegrationsTab() {
  const connected = integrations.filter(i => i.status === "connected").length;
  const total = integrations.length;

  return (
    <div>
      <SectionHeader title="Integrations" subtitle="Connected Services · AgentOS Ecosystem" />
      <div className="px-6 py-5">
        <div className="grid grid-cols-4 gap-4 mb-5">
          <div className="bg-zinc-950 border border-emerald-900 rounded p-4 text-center">
            <div className="text-2xl font-bold font-mono text-emerald-400">{connected}</div>
            <div className="text-xs text-zinc-500 uppercase mt-1">Connected</div>
          </div>
          <div className="bg-zinc-950 border border-zinc-800 rounded p-4 text-center">
            <div className="text-2xl font-bold font-mono text-white">{total}</div>
            <div className="text-xs text-zinc-500 uppercase mt-1">Total</div>
          </div>
          <div className="bg-zinc-950 border border-zinc-800 rounded p-4 text-center">
            <div className="text-2xl font-bold font-mono text-amber-400">1</div>
            <div className="text-xs text-zinc-500 uppercase mt-1">Pending</div>
          </div>
          <div className="bg-zinc-950 border border-zinc-800 rounded p-4 text-center">
            <div className="text-2xl font-bold font-mono text-zinc-400">1</div>
            <div className="text-xs text-zinc-500 uppercase mt-1">Partial</div>
          </div>
        </div>
        <div className="space-y-1">
          {integrations.map(i => (
            <div key={i.name} className="flex items-center justify-between bg-zinc-950 border border-zinc-800 rounded px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-zinc-800 rounded flex items-center justify-center text-xs font-bold text-white">
                  {i.icon}
                </div>
                <div>
                  <div className="text-white text-sm font-medium">{i.name}</div>
                  <div className="text-xs text-zinc-500">{i.desc}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <StatusDot ok={i.status === "connected"} warn={i.status === "partial"} />
                <span className={`text-xs font-mono ${i.status === "connected" ? "text-emerald-400" : i.status === "pending" ? "text-amber-400" : "text-zinc-500"}`}>
                  {i.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

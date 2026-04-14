import { SectionHeader, StatusDot } from "./shared";

const ventures = [
  { name: "Irrig8", equity: "100%", stage: "Operating", next: "ARPA-E draft", sub: "AgentOS · AgriOS", detail: "Center-pivot · San Luis Valley" },
  { name: "Valley Players Club", equity: "80%", stage: "Pre-launch", next: "Studio build", sub: "Gaming Studio", detail: "Monte Vista, CO" },
  { name: "ARD", equity: "100%", stage: "R&D", next: "Patent filings", sub: "Autonomous Research Div.", detail: "Agentic R&D" },
  { name: "RAIN", equity: "100%", stage: "Standby", next: "Water court prep", sub: "Rain Analytics Inc.", detail: "Water intelligence" },
  { name: "Trenchbabys LLC", equity: "51%", stage: "Dormant", next: "TBD", sub: "Subsurface Tech", detail: "Infrastructure" },
  { name: "Build-A-Biz", equity: "—", stage: "SBA Phase 1", next: "Application", sub: "SBA Program", detail: "SBA mentoring" },
];

export function VenturesTab() {
  return (
    <div>
      <SectionHeader title="Ventures" subtitle="Bxthre3 Portfolio · 6 Subsidiaries" />
      <div className="px-6 py-5">
        <div className="grid grid-cols-2 gap-4">
          {ventures.map(v => (
            <div key={v.name} className="bg-zinc-950 border border-zinc-800 rounded p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-white text-lg">{v.name}</span>
                <StatusDot ok={v.stage === "Operating" || v.stage === "Pre-launch"} />
              </div>
              <div className="text-xs text-emerald-500 mb-1">{v.sub}</div>
              <div className="text-xs text-zinc-500 mb-1">{v.equity} equity</div>
              <div className="text-xs text-zinc-600 mb-3">{v.detail}</div>
              <div className="flex items-center justify-between border-t border-zinc-800 pt-3">
                <div>
                  <div className="text-xs text-zinc-600">Stage</div>
                  <div className="text-sm text-white">{v.stage}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-zinc-600">Next</div>
                  <div className="text-sm text-zinc-300">{v.next}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

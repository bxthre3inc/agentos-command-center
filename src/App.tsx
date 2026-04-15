import { useState, useEffect } from "react";
import Overview from "./components/OverviewTab";
import Workforce from "./components/WorkforceTab";
import Chairman from "./components/ChairmanTab";
import Irrig8 from "./components/Irrig8Tab";
import Ventures from "./components/VenturesTab";
import Grants from "./components/GrantsTab";
import Integrations from "./components/IntegrationsTab";
import Actions from "./components/ActionsTab";
import { TrainingTab } from "./components/TrainingTab";

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "workforce", label: "Workforce" },
  { id: "chairman", label: "Chairman Queue" },
  { id: "irrig8", label: "Irrig8" },
  { id: "ventures", label: "Ventures" },
  { id: "grants", label: "Grants" },
  { id: "integrations", label: "Integrations" },
  { id: "actions", label: "Quick Actions" },
  { id: "training", label: "Training" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Top bar */}
      <div className="bg-zinc-950 border-b border-zinc-800 px-4 py-3 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <div className="text-base font-bold tracking-widest whitespace-nowrap">
            AGENTOS <span className="text-emerald-500 text-xs">Command Center</span>
          </div>
          <div className="flex gap-1">
            {tabs.map(t => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`px-3 py-1 text-xs rounded transition-colors whitespace-nowrap ${
                  activeTab === t.id
                    ? "bg-emerald-700 text-white"
                    : "text-zinc-500 hover:text-white hover:bg-zinc-800"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
        <div className="text-xs text-zinc-600 whitespace-nowrap pl-4">
          Bxthre3 Inc · Monte Vista, CO
        </div>
      </div>

      {/* Tab content */}
      <div className="max-h-[calc(100vh-52px)] overflow-y-auto">
        {activeTab === "overview" && <Overview />}
        {activeTab === "workforce" && <Workforce />}
        {activeTab === "chairman" && <Chairman />}
        {activeTab === "irrig8" && <Irrig8 />}
        {activeTab === "ventures" && <Ventures />}
        {activeTab === "grants" && <Grants />}
        {activeTab === "integrations" && <Integrations />}
        {activeTab === "actions" && <Actions />}
        {activeTab === "training" && <TrainingTab />}
      </div>
    </div>
  );
}

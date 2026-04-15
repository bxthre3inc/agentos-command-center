import { useState } from "react";
import { TierBadge, SectionHeader } from "./shared";

export default function Training() {
  const [prompt, setPrompt] = useState("");

  const handleInfer = async () => {
    if (!prompt.trim()) return;
    const res = await fetch("http://127.0.0.1:3097/api/runtime", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: "zo-cloud", prompt }),
    });
    const data = await res.json();
    alert(`Inference done in ${data.duration_ms}ms\nTier: ${data.tier}\nTool: ${data.tool_called ?? "none"}`);
  };

  return (
    <div className="p-4 space-y-4">
      <SectionHeader title="Agent Training" subtitle="LFM 2.5 fine-tuning pipeline" />
      <div className="bg-zinc-800 rounded p-4 space-y-3">
        <h3 className="text-sm font-semibold text-white">Live Inference Test</h3>
        <textarea
          className="w-full bg-zinc-900 text-white text-sm rounded p-2 font-mono h-24 resize-none border border-zinc-700"
          placeholder="Enter a tool call prompt..."
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
        />
        <button onClick={handleInfer} className="bg-blue-700 hover:bg-blue-600 text-white text-sm px-4 py-2 rounded">
          Run Inference
        </button>
      </div>
      <div className="bg-zinc-800 rounded p-4">
        <h3 className="text-sm font-semibold text-white mb-3">Training Stages</h3>
        {["S0_COLLECT", "S1_EVAL", "S2_PREP", "S3_TRAIN", "S4_DEPLOY"].map((stage, i) => (
          <div key={stage} className="flex items-center gap-3 mb-2">
            <span className="text-xs font-mono text-gray-400 w-24">{stage}</span>
            <div className="flex-1 h-2 bg-zinc-700 rounded">
              <div className={`h-2 rounded ${i < 3 ? "bg-green-600" : "bg-zinc-600"}`} style={{ width: `${(i / 4) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

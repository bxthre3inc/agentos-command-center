import { useState } from "react";

export function TrainingTab() {
  const [runId, setRunId] = useState("");
  const [stage, setStage] = useState("");
  const [samples, setSamples] = useState(0);
  const [accuracy, setAccuracy] = useState(0);
  const [status, setStatus] = useState("idle");
  const [loading, setLoading] = useState(false);

  const createRun = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://127.0.0.1:3097/api/training/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ agent_did: "did:agentos:chairman", base_model: "LFM2.5-350M" }),
      });
      const data = await res.json();
      setRunId(data.run_id);
      setStage(data.stage);
      setStatus(data.status);
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  const submitSamples = async () => {
    if (!runId) return;
    setLoading(true);
    for (let i = 0; i < 20; i++) {
      await fetch(`http://127.0.0.1:3097/api/training/run/${runId}/sample`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: "assistant", content: `tool call ${i}`, lfm_tool_call: "ping()", sample_type: "TOOL_CALL", grade_score: 0.98 }),
      });
    }
    const res = await fetch(`http://127.0.0.1:3097/api/training/run/${runId}`);
    const data = await res.json();
    setSamples(data.samples);
    setAccuracy(data.accuracy);
    setStage(data.stage);
    setStatus(data.status);
    setLoading(false);
  };

  const advance = async () => {
    if (!runId) return;
    setLoading(true);
    await fetch(`http://127.0.0.1:3097/api/training/run/${runId}/advance`, { method: "POST" });
    const res = await fetch(`http://127.0.0.1:3097/api/training/run/${runId}`);
    const data = await res.json();
    setStage(data.stage);
    setStatus(data.status);
    setLoading(false);
  };

  const approveHITL = async () => {
    if (!runId) return;
    setLoading(true);
    await fetch(`http://127.0.0.1:3097/api/training/run/${runId}/hitl/approve`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ approver_did: "did:agentos:chairman" }),
    });
    const res = await fetch(`http://127.0.0.1:3097/api/training/run/${runId}`);
    const data = await res.json();
    setStage(data.stage);
    setStatus(data.status);
    setLoading(false);
  };

  const stageOrder = ["S0_COLLECT", "S1_EVAL", "S2_HITL", "S3_TRAIN", "DONE"];
  const currentIdx = stage ? stageOrder.indexOf(stage) : -1;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-white">LFM 2.5 Training Pipeline</h2>
        <span className="text-xs text-zinc-500">Stage Gates: S0→S1→S2→S3→Done</span>
      </div>

      {/* Stage Progress */}
      <div className="flex gap-1">
        {stageOrder.map((s, i) => {
          const passed = currentIdx > i;
          const active = currentIdx === i;
          return (
            <div key={s} className={`flex-1 h-2 rounded ${passed ? "bg-emerald-500" : active ? "bg-amber-500" : "bg-zinc-700"}`} />
          );
        })}
      </div>
      <div className="flex justify-between text-xs text-zinc-500">
        <span>COLLECT</span><span>EVAL</span><span>HITL</span><span>TRAIN</span><span>DONE</span>
      </div>

      {/* Run Info */}
      {runId && (
        <div className="bg-zinc-900 rounded-lg p-4 space-y-2 border border-zinc-800">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div><span className="text-zinc-500">Run ID:</span> <span className="text-emerald-400 font-mono text-xs">{runId}</span></div>
            <div><span className="text-zinc-500">Stage:</span> <span className={`font-bold ${stage === "S3_TRAIN" ? "text-emerald-400" : stage === "S2_HITL" ? "text-amber-400" : "text-blue-400"}`}>{stage}</span></div>
            <div><span className="text-zinc-500">Samples:</span> <span className="text-white">{samples}</span></div>
            <div><span className="text-zinc-500">Accuracy:</span> <span className={accuracy >= 0.70 ? "text-emerald-400" : "text-amber-400"}>{(accuracy * 100).toFixed(1)}%</span></div>
            <div><span className="text-zinc-500">Status:</span> <span className="text-white">{status}</span></div>
          </div>
        </div>
      )}

      {/* Controls */}
      <div className="flex gap-2">
        <button onClick={createRun} disabled={loading || !!runId} className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:bg-zinc-700 disabled:text-zinc-500 text-white text-sm rounded">
          {runId ? "Run Active" : "Create Run"}
        </button>
        <button onClick={submitSamples} disabled={loading || stage !== "S0_COLLECT"} className="px-4 py-2 bg-blue-600 hover:bg-blue-500 disabled:bg-zinc-700 disabled:text-zinc-500 text-white text-sm rounded">
          Collect Samples (20)
        </button>
        <button onClick={advance} disabled={loading || stage === "S2_HITL" || stage === "S3_TRAIN" || stage === "DONE"} className="px-4 py-2 bg-amber-600 hover:bg-amber-500 disabled:bg-zinc-700 disabled:text-zinc-500 text-white text-sm rounded">
          Advance Stage
        </button>
        <button onClick={approveHITL} disabled={loading || stage !== "S2_HITL"} className="px-4 py-2 bg-purple-600 hover:bg-purple-500 disabled:bg-zinc-700 disabled:text-zinc-500 text-white text-sm rounded">
          Approve HITL
        </button>
      </div>

      {/* Gate thresholds */}
      <div className="text-xs text-zinc-500 bg-zinc-900 rounded p-3 border border-zinc-800">
        <p className="font-bold text-white mb-1">Stage Gates</p>
        <p>S0→S1: Requires ≥20 samples</p>
        <p>S1→S2: Requires accuracy ≥70%</p>
        <p>S2→S3: Requires human approval</p>
      </div>
    </div>
  );
}
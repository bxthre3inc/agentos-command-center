import { useGatewayData, TierBadge } from "./shared";

export default function Evaluator() {
  const { data, loading } = useGatewayData();
  if (loading) return <div className="text-gray-400 p-4">Loading...</div>;
  const ev = data?.evals ?? {};
  const dist = ev.distribution ?? {};
  return (
    <div className="p-4 space-y-4">
      <h2 className="text-lg font-semibold text-white">Evaluator — Tool Call Accuracy</h2>
      <div className="grid grid-cols-3 gap-3">
        {Object.entries(dist).map(([grade, count]) => (
          <div key={grade} className={`rounded p-3 text-center ${grade === "CORRECT" ? "bg-green-900 border border-green-700" : "bg-red-900 border border-red-700"}`}>
            <div className="text-2xl font-mono text-white">{count}</div>
            <div className="text-xs text-gray-300">{grade}</div>
          </div>
        ))}
      </div>
      <div className="bg-zinc-800 rounded p-3">
        <div className="text-sm text-gray-400">Accuracy</div>
        <div className="text-xl font-mono text-white">{ev.accuracy ?? "0%"}</div>
      </div>
    </div>
  );
}

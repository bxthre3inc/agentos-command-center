import { useGatewayData } from "./shared";

export default function Chairman() {
  const { data, loading } = useGatewayData();
  if (loading) return <div className="text-gray-400 p-4">Loading...</div>;
  const pending = data?.chairman?.items ?? [];
  return (
    <div className="p-4 space-y-4">
      <h2 className="text-lg font-semibold text-white">Chairman Queue — HITL Review</h2>
      {pending.length === 0 && <div className="text-gray-500 bg-zinc-800 rounded p-6 text-center">No pending items — queue clear</div>}
      {pending.map((item: any) => (
        <div key={item.item_id} className="bg-zinc-800 rounded p-4 border border-yellow-700">
          <div className="flex items-start justify-between mb-2">
            <div>
              <div className="font-mono text-yellow-300 text-sm">{item.tool_name}</div>
              <div className="text-xs text-gray-400">Agent: {item.agent_did}</div>
            </div>
            <span className="text-xs px-2 py-0.5 rounded bg-yellow-900 text-yellow-300">{item.tier}</span>
          </div>
          <div className="text-xs text-gray-300 font-mono bg-zinc-900 rounded p-2 mt-2">{item.raw_lfm_call}</div>
        </div>
      ))}
    </div>
  );
}

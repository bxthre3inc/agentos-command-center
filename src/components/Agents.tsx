import { useGatewayData } from "./shared";

export default function Agents() {
  const { data, loading } = useGatewayData();
  if (loading) return <div className="text-gray-400 p-4">Loading...</div>;
  const agents = data?.agents?.agents ?? [];
  return (
    <div className="p-4 space-y-4">
      <h2 className="text-lg font-semibold text-white">Agent Roster</h2>
      {agents.length === 0 && <p className="text-gray-500">No agents registered</p>}
      {agents.map((a: any) => (
        <div key={a.id} className="bg-zinc-800 rounded p-3 flex items-center justify-between">
          <div>
            <div className="font-medium text-white">{a.name ?? a.id}</div>
            <div className="text-xs text-gray-400 font-mono">{a.did ?? a.id}</div>
          </div>
          <div className="flex items-center gap-2">
            <span className={`text-xs px-2 py-0.5 rounded ${a.status === "active" ? "bg-green-900 text-green-300" : "bg-zinc-700 text-gray-400"}`}>{a.status ?? "idle"}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

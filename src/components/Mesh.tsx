import { useGatewayData, StatusDot } from "./shared";

export default function Mesh() {
  const { data, loading } = useGatewayData();
  if (loading) return <div className="text-gray-400 p-4">Loading...</div>;
  const mesh = data?.mesh ?? {};
  const peers = mesh.peers ?? [];
  return (
    <div className="p-4 space-y-4">
      <h2 className="text-lg font-semibold text-white">Peer Mesh</h2>
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-zinc-800 rounded p-3 text-center">
          <div className="text-2xl font-mono text-white">{mesh.peer_count ?? 0}</div>
          <div className="text-xs text-gray-400">Peers</div>
        </div>
        <div className="bg-zinc-800 rounded p-3 text-center">
          <div className="text-2xl font-mono text-white">{mesh.total_messages ?? 0}</div>
          <div className="text-xs text-gray-400">Messages</div>
        </div>
        <div className="bg-zinc-800 rounded p-3 text-center">
          <div className="text-2xl font-mono text-white">{peers.filter((p: any) => p.status === "active").length}</div>
          <div className="text-xs text-gray-400">Active</div>
        </div>
      </div>
      {peers.map((p: any) => (
        <div key={p.peer_id} className="bg-zinc-800 rounded p-3 flex items-center gap-3">
          <StatusDot status={p.status === "active" ? "ok" : "warning"} />
          <div className="flex-1">
            <div className="font-mono text-white text-sm">{p.peer_id}</div>
            <div className="text-xs text-gray-400">{p.capabilities?.join(", ")}</div>
          </div>
          <div className="text-xs text-gray-400">{p.status}</div>
        </div>
      ))}
    </div>
  );
}

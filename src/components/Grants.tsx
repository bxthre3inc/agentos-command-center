import { useGatewayData } from "./shared";

export default function Grants() {
  const { data, loading } = useGatewayData();
  if (loading) return <div className="text-gray-400 p-4">Loading...</div>;
  const grants = data?.grants?.grants ?? [];
  return (
    <div className="p-4 space-y-4">
      <h2 className="text-lg font-semibold text-white">Grants Pipeline</h2>
      {grants.length === 0 && <p className="text-gray-500">No grants loaded</p>}
      {grants.map((g: any) => (
        <div key={g.name} className="bg-zinc-800 rounded p-4 flex items-center justify-between">
          <div>
            <div className="font-bold text-white">{g.name}</div>
            <div className="text-xs text-gray-400">{g.agency}</div>
          </div>
          <div className="text-right">
            <div className="font-mono text-white">{g.amount}</div>
            <span className={`text-xs px-2 py-0.5 rounded ${g.status === "active" ? "bg-green-900 text-green-300" : "bg-yellow-900 text-yellow-300"}`}>{g.status}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

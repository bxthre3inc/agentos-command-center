import { useGatewayData } from "./shared";

export default function Subsidiaries() {
  const { data, loading } = useGatewayData();
  if (loading) return <div className="text-gray-400 p-4">Loading...</div>;
  const subs = data?.subsidiaries?.subsidiaries ?? [];
  return (
    <div className="p-4 space-y-4">
      <h2 className="text-lg font-semibold text-white">Subsidiaries</h2>
      {subs.length === 0 && <p className="text-gray-500">No subsidiaries loaded</p>}
      {subs.map((s: any) => (
        <div key={s.name} className="bg-zinc-800 rounded p-4 flex items-center justify-between">
          <div>
            <div className="font-bold text-white text-lg">{s.name}</div>
            <div className="text-xs text-gray-400">{s.sector}</div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-mono text-white">{s.health}%</div>
            <div className={`text-xs ${s.health >= 80 ? "text-green-400" : "text-yellow-400"}`}>{s.status}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

import { useState, useEffect } from "react";
import { fetchDashboard } from "../lib/api";

export function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-4">
      <h2 className="text-lg font-semibold text-white">{title}</h2>
      {subtitle && <p className="text-sm text-gray-400">{subtitle}</p>}
    </div>
  );
}

export function StatusDot({ status }: { status: string }) {
  const color = status === "APPROVED" || status === "active" || status === "ok" || status === "idle"
    ? "bg-green-500"
    : status === "PENDING" || status === "pending" || status === "warning"
    ? "bg-yellow-500"
    : "bg-gray-500";
  return <span className={`inline-block w-2 h-2 rounded-full ${color}`} />;
}

export function TierBadge({ tier }: { tier: string }) {
  const cls = tier === "T0"
    ? "bg-green-900 text-green-300 border-green-700"
    : tier === "T1"
    ? "bg-yellow-900 text-yellow-300 border-yellow-700"
    : "bg-red-900 text-red-300 border-red-700";
  return <span className={`px-2 py-0.5 text-xs rounded border font-mono ${cls}`}>{tier}</span>;
}

export function useGatewayData() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchDashboard()
      .then(setData)
      .catch((e: any) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return { data, loading, error };
}

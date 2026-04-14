// API client for AgentOS Unified Gateway
const API = import.meta.env.VITE_GATEWAY_URL || "http://127.0.0.1:3097";
const ZO = import.meta.env.VITE_ZO_URL || "https://brodiblanco.zo.space";

export const agenticStatus = () =>
  fetch(`${ZO}/api/agentic/status`).then(r => r.ok ? r.json() : null).catch(() => null);

export const agenticWorkqueue = () =>
  fetch(`${ZO}/api/agentic/workqueue`).then(r => r.ok ? r.json() : null).catch(() => null);

export const chairmanPending = () =>
  fetch(`${API}/api/chairman/pending`).then(r => r.ok ? r.json() : null).catch(() => null);

export const chairmanApprove = (enqueued_id: string, rationale = "") =>
  fetch(`${API}/api/chairman/approve`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ enqueued_id, rationale }),
  }).then(r => r.ok ? r.json() : null).catch(() => null);

export const chairmanDeny = (enqueued_id: string, rationale = "") =>
  fetch(`${API}/api/chairman/deny`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ enqueued_id, rationale }),
  }).then(r => r.ok ? r.json() : null).catch(() => null);

export const routeIntent = (intent: string, source = "chat") =>
  fetch(`${ZO}/api/agentic/route`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ intent, source }),
  }).then(r => r.ok ? r.json() : null).catch(() => null);

export const gatewayInfo = () =>
  fetch(`${API}/api/gateway/info`).then(r => r.ok ? r.json() : null).catch(() => null);

export const listTools = () =>
  fetch(`${API}/api/tools`).then(r => r.ok ? r.json() : null).catch(() => null);

export const agenticStarting5 = () =>
  fetch(`${ZO}/api/agentic/starting5`).then(r => r.ok ? r.json() : null).catch(() => null);

export const agenticIntegrations = () =>
  fetch(`${ZO}/api/agentic/integrations`).then(r => r.ok ? r.json() : null).catch(() => null);

export const grants = [
  { name: "ARPA-E OPEN 2026", agency: "DOE", deadline: "2026-05-01", status: "P1", amount: "$1M–$2.5M" },
  { name: "CIG Colorado", agency: "USDA", deadline: "2026-05-31", status: "P2", amount: "$250K" },
  { name: "USDA SBIR Phase 1", agency: "USDA", deadline: "2026-06-15", status: "P2", amount: "$175K" },
  { name: "EPA Small Business", agency: "EPA", deadline: "2026-07-31", status: "P3", amount: "$100K" },
  { name: "NSF S-STEM", agency: "NSF", deadline: "2026-09-30", status: "P3", amount: "$500K" },
];

export const ventures = [
  { name: "Irrig8", equity: "100%", stage: "Operating", next: "ARPA-E draft", sub: "AgentOS · AgriOS" },
  { name: "Valley Players Club", equity: "80%", stage: "Pre-launch", next: "Studio build", sub: "Gaming Studio" },
  { name: "ARD", equity: "100%", stage: "R&D", next: "Patent filings", sub: "Autonomous Research" },
  { name: "RAIN", equity: "100%", stage: "Standby", next: "Water court prep", sub: "Rain Analytics Inc." },
  { name: "Trenchbabys LLC", equity: "51%", stage: "Dormant", next: "TBD", sub: "Subsurface Tech" },
  { name: "Build-A-Biz", equity: "—", stage: "SBA Phase 1", next: "Application", sub: "SBA Program" },
];

export const integrations = [
  { name: "Linear", status: "connected", icon: "L" },
  { name: "Notion", status: "connected", icon: "N" },
  { name: "Airtable", status: "connected", icon: "A" },
  { name: "Gmail", status: "connected", icon: "G" },
  { name: "Spotify", status: "connected", icon: "S" },
  { name: "Dropbox", status: "connected", icon: "D" },
  { name: "GitHub", status: "pending", icon: "GH" },
  { name: "Stripe", status: "partial", icon: "$" },
];

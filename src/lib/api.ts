const API = 'http://127.0.0.1:3097';

export async function fetchDashboard() {
  const [tools, agents, subsidiaries, grants, chairman, runtime, mesh, evals] = await Promise.all([
    fetch(`${API}/api/tools`).then(r => r.json()),
    fetch(`${API}/api/agents`).then(r => r.json()),
    fetch(`${API}/api/subsidiaries`).then(r => r.json()),
    fetch(`${API}/api/grants`).then(r => r.json()),
    fetch(`${API}/api/chairman/pending`).then(r => r.json()),
    fetch(`${API}/api/runtime`).then(r => r.json()),
    fetch(`${API}/api/mesh/summary`).then(r => r.json()),
    fetch(`${API}/api/eval/summary?agent_id=agentic`).then(r => r.json()),
  ]);
  return { tools, agents, subsidiaries, grants, chairman, runtime, mesh, evals };
}

export async function fetchEvents() {
  const r = await fetch(`${API}/api/events`);
  return r.json();
}

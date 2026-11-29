const base = process.env.API_URL ?? "http://127.0.0.1:8787";
const health = await fetch(base + "/health");
if (!health.ok) throw new Error("health endpoint failed");
const modules = await fetch(base + "/api/v1/modules").then(r => r.json());
if (modules.modules?.length !== 2) throw new Error("expected two registered modules");
console.log("SINA platform smoke check passed");

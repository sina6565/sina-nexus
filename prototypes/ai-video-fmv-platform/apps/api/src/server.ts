import { createServer } from "node:http";
import { analyzeVideo } from "../../../modules/video-assurance/src/service.js";
import { optimizeFmv } from "../../../modules/fmv-optimizer/src/service.js";

const port = Number(process.env.PORT ?? 8787);
const send = (res: import("node:http").ServerResponse, status: number, data: unknown) => {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8", "access-control-allow-origin": process.env.WEB_ORIGIN ?? "http://localhost:5173" });
  res.end(JSON.stringify(data));
};
const readJson = async (req: import("node:http").IncomingMessage) => {
  let raw = "";
  for await (const chunk of req) raw += chunk;
  if (raw.length > 1_000_000) throw new Error("Payload too large");
  return raw ? JSON.parse(raw) : {};
};

createServer(async (req, res) => {
  if (req.method === "OPTIONS") { res.writeHead(204, { "access-control-allow-origin": process.env.WEB_ORIGIN ?? "*", "access-control-allow-methods": "GET,POST,OPTIONS", "access-control-allow-headers": "content-type" }); return res.end(); }
  const url = new URL(req.url ?? "/", "http://localhost");
  try {
    if (req.method === "GET" && url.pathname === "/health") return send(res, 200, { status: "ok", service: "sina-creative-intelligence", version: "0.1.0" });
    if (req.method === "GET" && url.pathname === "/api/v1/modules") return send(res, 200, { modules: [{ id: "video-assurance", status: "prototype" }, { id: "fmv-optimizer", status: "prototype" }] });
    if (req.method === "POST" && url.pathname === "/api/v1/video-assurance/analyze") return send(res, 200, analyzeVideo(await readJson(req)));
    if (req.method === "POST" && url.pathname === "/api/v1/fmv/optimize") return send(res, 200, optimizeFmv(await readJson(req)));
    return send(res, 404, { error: "NOT_FOUND", path: url.pathname });
  } catch (error) {
    return send(res, 400, { error: "INVALID_REQUEST", message: error instanceof Error ? error.message : "Unknown error" });
  }
}).listen(port, "0.0.0.0", () => console.log(`SINA Creative Intelligence API listening on :${port}`));

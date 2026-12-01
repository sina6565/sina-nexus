import { describe, expect, it } from "vitest";
import { AuthorizationPolicy } from "../src/authorization.js";
import { InMemoryAuditSink } from "../src/audit.js";
import { McpGateway } from "../src/gateway.js";
import { ConnectorRegistry } from "../src/registry.js";
import type { McpTransport } from "../src/transport.js";

const manifest = {
  id: "demo-server",
  name: "Demo MCP Server",
  version: "1.0.0",
  transport: "http" as const,
  endpoint: "https://mcp.example.test",
  enabled: true,
  tools: [{ name: "lookup", inputSchema: { type: "object" }, risk: "read" as const }],
};

describe("McpGateway", () => {
  it("denies calls without an explicit grant and audits the denial", async () => {
    const registry = new ConnectorRegistry();
    registry.register(manifest);
    const audit = new InMemoryAuditSink();
    const transport: McpTransport = { callTool: async () => ({ content: "ok" }) };
    const gateway = new McpGateway(registry, new AuthorizationPolicy(), { get: async () => undefined }, transport, audit);

    await expect(gateway.invoke({ id: "agent-1", roles: [] }, {
      connectorId: "demo-server", toolName: "lookup", arguments: {}, requestId: "req-1",
    })).rejects.toThrow("not authorized");
    expect(audit.events[0]?.outcome).toBe("denied");
    expect(audit.events[0]?.reason).toBe("missing_grant");
  });

  it("routes an explicitly granted call and records success", async () => {
    const registry = new ConnectorRegistry();
    registry.register(manifest);
    const policy = new AuthorizationPolicy([{
      principalId: "agent-1", connectorId: "demo-server", toolName: "lookup", approvedAt: new Date().toISOString(),
    }]);
    const audit = new InMemoryAuditSink();
    const transport: McpTransport = { callTool: async () => ({ content: { answer: "42" } }) };
    const gateway = new McpGateway(registry, policy, { get: async () => "server-secret" }, transport, audit);

    const result = await gateway.invoke({ id: "agent-1", roles: [] }, {
      connectorId: "demo-server", toolName: "lookup", arguments: {}, requestId: "req-2",
    });
    expect(result.content).toEqual({ answer: "42" });
    expect(audit.events[0]?.outcome).toBe("success");
  });
});

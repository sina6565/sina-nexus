import type { AuditSink } from "./audit.js";
import type { AuthorizationPolicy } from "./authorization.js";
import type { ConnectorRegistry } from "./registry.js";
import type { SecretStore } from "./secrets.js";
import type { McpTransport } from "./transport.js";
import type { Principal, ToolCall, ToolResult } from "./types.js";

export class McpGateway {
  constructor(
    private readonly registry: ConnectorRegistry,
    private readonly policy: AuthorizationPolicy,
    private readonly secrets: SecretStore,
    private readonly transport: McpTransport,
    private readonly audit: AuditSink,
  ) {}

  async invoke(principal: Principal, call: ToolCall): Promise<ToolResult> {
    const base = {
      at: new Date().toISOString(),
      requestId: call.requestId,
      principalId: principal.id,
      connectorId: call.connectorId,
      toolName: call.toolName,
    };
    const connector = this.registry.get(call.connectorId);
    if (!connector || !connector.enabled) {
      await this.audit.write({ ...base, outcome: "denied", reason: "connector_unavailable" });
      throw new Error("Connector unavailable");
    }
    const tool = connector.tools.find((item) => item.name === call.toolName);
    if (!tool) {
      await this.audit.write({ ...base, outcome: "denied", reason: "tool_not_registered" });
      throw new Error("Tool is not registered");
    }
    if (!this.policy.isAllowed(principal, call.connectorId, call.toolName)) {
      await this.audit.write({ ...base, outcome: "denied", reason: "missing_grant" });
      throw new Error("Tool invocation is not authorized");
    }
    if (tool.risk === "destructive" && !principal.roles.includes("admin")) {
      await this.audit.write({ ...base, outcome: "denied", reason: "admin_approval_required" });
      throw new Error("Destructive tools require an administrator");
    }

    try {
      const credential = await this.secrets.get(call.connectorId, "ACCESS_TOKEN");
      const result = await this.transport.callTool(call, credential ? { ACCESS_TOKEN: credential } : undefined);
      await this.audit.write({ ...base, outcome: result.isError ? "error" : "success" });
      return result;
    } catch (error) {
      await this.audit.write({ ...base, outcome: "error", reason: "transport_error" });
      throw error;
    }
  }
}

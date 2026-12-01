export type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };

export interface ConnectorManifest {
  id: string;
  name: string;
  version: string;
  transport: "stdio" | "http";
  endpoint?: string;
  enabled: boolean;
  tools: ToolDefinition[];
}

export interface ToolDefinition {
  name: string;
  description?: string;
  inputSchema: Record<string, unknown>;
  risk: "read" | "write" | "destructive";
}

export interface Principal {
  id: string;
  roles: string[];
}

export interface ToolGrant {
  principalId: string;
  connectorId: string;
  toolName: string;
  approvedAt: string;
  expiresAt?: string;
}

export interface ToolCall {
  connectorId: string;
  toolName: string;
  arguments: Record<string, JsonValue>;
  requestId: string;
}

export interface ToolResult {
  content: JsonValue;
  isError?: boolean;
}

export interface AuditEvent {
  at: string;
  requestId: string;
  principalId: string;
  connectorId: string;
  toolName: string;
  outcome: "allowed" | "denied" | "success" | "error";
  reason?: string;
}

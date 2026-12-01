import type { ToolCall, ToolResult } from "./types.js";

/** Adapter boundary: concrete MCP SDK transports are plugged in behind this interface. */
export interface McpTransport {
  callTool(call: ToolCall, credentials?: Readonly<Record<string, string>>): Promise<ToolResult>;
  close?(): Promise<void>;
}

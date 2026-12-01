import { describe, expect, it } from "vitest";
import { ConnectorRegistry } from "../src/registry.js";

describe("ConnectorRegistry", () => {
  it("rejects duplicate tool names", () => {
    const registry = new ConnectorRegistry();
    expect(() => registry.register({
      id: "duplicate-tools", name: "Bad manifest", version: "1", transport: "stdio", enabled: true,
      tools: [
        { name: "run", inputSchema: {}, risk: "read" },
        { name: "run", inputSchema: {}, risk: "write" },
      ],
    })).toThrow("unique");
  });
});

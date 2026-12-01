import type { ConnectorManifest } from "./types.js";

const ID = /^[a-z0-9][a-z0-9._-]{1,62}$/;

export class ConnectorRegistry {
  private readonly connectors = new Map<string, ConnectorManifest>();

  register(manifest: ConnectorManifest): void {
    if (!ID.test(manifest.id)) throw new Error("Invalid connector id");
    if (!manifest.name.trim() || !manifest.version.trim()) throw new Error("Connector name and version are required");
    if (manifest.transport === "http" && !manifest.endpoint) throw new Error("HTTP connectors require an endpoint");
    const toolNames = new Set<string>();
    for (const tool of manifest.tools) {
      if (!tool.name.trim() || toolNames.has(tool.name)) throw new Error("Tool names must be non-empty and unique");
      toolNames.add(tool.name);
    }
    this.connectors.set(manifest.id, structuredClone(manifest));
  }

  get(connectorId: string): ConnectorManifest | undefined {
    const item = this.connectors.get(connectorId);
    return item ? structuredClone(item) : undefined;
  }

  list(): ConnectorManifest[] {
    return [...this.connectors.values()].map((item) => structuredClone(item));
  }

  setEnabled(connectorId: string, enabled: boolean): void {
    const item = this.connectors.get(connectorId);
    if (!item) throw new Error("Unknown connector");
    this.connectors.set(connectorId, { ...item, enabled });
  }
}

/** Secret values must be supplied by a server-side vault adapter. Never expose them to browser clients or logs. */
export interface SecretStore {
  get(connectorId: string, key: string): Promise<string | undefined>;
}

export class EnvironmentSecretStore implements SecretStore {
  constructor(private readonly values: Readonly<Record<string, string | undefined>>) {}

  async get(connectorId: string, key: string): Promise<string | undefined> {
    const safeConnector = connectorId.toUpperCase().replace(/[^A-Z0-9]/g, "_");
    const safeKey = key.toUpperCase().replace(/[^A-Z0-9]/g, "_");
    return this.values[`SINA_MCP_${safeConnector}_${safeKey}`];
  }
}

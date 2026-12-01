import type { Principal, ToolGrant } from "./types.js";

export class AuthorizationPolicy {
  constructor(private readonly grants: ToolGrant[] = []) {}

  isAllowed(principal: Principal, connectorId: string, toolName: string, now = Date.now()): boolean {
    if (principal.roles.includes("admin")) return true;
    return this.grants.some((grant) =>
      grant.principalId === principal.id &&
      grant.connectorId === connectorId &&
      grant.toolName === toolName &&
      (!grant.expiresAt || Date.parse(grant.expiresAt) > now)
    );
  }

  addGrant(grant: ToolGrant): void {
    const exists = this.grants.some((item) =>
      item.principalId === grant.principalId &&
      item.connectorId === grant.connectorId &&
      item.toolName === grant.toolName
    );
    if (exists) throw new Error("Grant already exists");
    this.grants.push({ ...grant });
  }

  revoke(principalId: string, connectorId: string, toolName: string): void {
    const index = this.grants.findIndex((grant) =>
      grant.principalId === principalId && grant.connectorId === connectorId && grant.toolName === toolName
    );
    if (index >= 0) this.grants.splice(index, 1);
  }
}

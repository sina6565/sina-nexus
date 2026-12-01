# SINA MCP Gateway

A vendor-neutral, server-side gateway boundary for connecting SINA Flow Builder agents to approved MCP tools.

## Initial capabilities

- Connector manifest registry with validation and enable/disable controls.
- Per-principal, per-connector, per-tool grants with optional expiry.
- Deny-by-default invocation; destructive tools require an administrator role.
- Server-side secret-store interface; credentials never enter browser-facing types.
- Transport adapter interface so the MCP SDK or remote HTTP transports can be integrated without coupling the workflow engine.
- Metadata-only audit events; arguments and credentials are intentionally excluded.

## Security boundary

This package is an initial library, not a production-ready hosted MCP service. Authentication of incoming HTTP requests, OAuth authorization-code/PKCE flows, tenant isolation, persistent grants, rate limiting, schema validation of tool arguments, SSRF protection, and a concrete MCP SDK transport remain required before production exposure. Do not register arbitrary user-supplied endpoints. HTTP connector endpoints must be validated by a trusted onboarding layer.

## Next vertical slice

1. Add an MCP SDK-backed transport adapter.
2. Add OAuth connection lifecycle and encrypted persistent secret storage.
3. Add tenant-scoped policy persistence and human approval for write/destructive tools.
4. Add integration tests against a local mock MCP server.

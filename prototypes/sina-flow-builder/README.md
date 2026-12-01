# SINA FLOW BUILDER — Research Prototype

Status: **Scaffold / implementation not started**  
Track: SINA NEXUS research prototype  
Target: A self-hostable, vendor-independent visual workflow builder inspired by the capabilities of integration platforms such as Flowgear. This is an independent SINA implementation, not a copy of Flowgear source or proprietary assets.

## Goal
Let a user describe an automation in natural language, have an AI planner produce a validated workflow graph, visually inspect/edit it, run it in a controlled execution runtime, inspect node inputs/outputs and logs, repair failures, version it, and publish it after approval.

## Proposed stack
- TypeScript monorepo packages.
- React + React Flow for the visual canvas.
- Zod (or equivalent runtime schemas) for workflow and node validation.
- MCP-compatible tool gateway plus explicit HTTP/webhook connectors.
- Durable execution interface; start with a local/in-memory development adapter and define a portable persistence interface. Do not assume MongoDB/Redis are available in this research prototype.
- Vitest for unit/integration tests; Playwright for browser-level tests.
- Free-first and self-hostable. No paid services, subscriptions, hosted infrastructure, or external API charges without explicit owner approval.

## Architecture boundaries
1. **Canvas UI** — graph editing, node configuration, run status, logs.
2. **Workflow schema** — versioned, deterministic graph format; typed ports and edges.
3. **AI planner** — converts intent to a proposed graph; never executes tools directly.
4. **Validation/compiler** — checks graph integrity, types, cycles, required inputs, permissions, and policy.
5. **Execution runtime** — runs nodes with bounded retries, timeout, cancellation, idempotency hooks, and structured outputs.
6. **Connector/MCP gateway** — capability discovery and scoped tool calls; secrets stay server-side.
7. **Approval/security** — explicit approvals for writes, external side effects, secrets, deployments, and destructive actions.
8. **Observability/versioning** — run history, per-node input/output redaction, trace IDs, immutable workflow versions.

## Proposed repository layout
```text
prototypes/sina-flow-builder/
  apps/
    web/                    # React visual builder
    api/                    # TypeScript API
  packages/
    workflow-schema/        # Versioned graph and node contracts
    workflow-core/          # Graph validation, compiler, planner interfaces
    execution-runtime/      # Scheduler, runner, retries, cancellation
    node-sdk/               # Typed node authoring SDK
    nodes-core/              # Trigger, condition, transform, HTTP, delay
    connectors/             # Provider-neutral connector interfaces
    mcp-gateway/             # MCP client/server adapters and policy boundary
    ai-planner/              # Prompt-to-graph planning and repair proposals
    security/                # Permissions, approvals, secret references, redaction
    observability/           # Events, traces, run logs
    storage/                 # Persistence interfaces and adapters
    shared/                  # Shared types and utilities
  examples/
    hello-workflow/
    webhook-to-http/
  tests/
    fixtures/
    integration/
    e2e/
  docs/
    architecture/
    security/
    decisions/
  scripts/
  .env.example
  package.json
  pnpm-workspace.yaml
  tsconfig.base.json
  README.md
```

## MVP sequence
1. Versioned workflow schema and graph validator.
2. Deterministic runtime for manual trigger, condition, transform, and HTTP mock nodes.
3. React Flow editor with save/load and node inspector.
4. Run panel with per-node status, logs, inputs/outputs, cancel and retry.
5. Prompt-to-workflow planner that returns a **proposal only**.
6. Approval-gated connector execution and MCP integration.
7. Versioning, replay-safe execution, and browser E2E tests.

## Non-negotiable engineering rules
- No eval or arbitrary generated-code execution in the runtime.
- AI-generated workflows are untrusted until schema and policy validation pass.
- Default-deny permissions; least privilege per connector and workflow.
- No secrets in browser bundles, workflow JSON, logs, fixtures, or commits.
- External side effects require explicit scoped approval.
- Every run has a trace ID and auditable state transitions.
- Test with mocks first; live integrations require separately configured credentials and explicit approval.
- Do not integrate into `AI_Studio_AI` until the NEXUS prototype has reproducible tests, license/security review, cost assessment, and owner approval.

## Current status
This commit creates the research scaffold only. It does **not** claim that the builder, runtime, MCP gateway, UI, or integrations are implemented.

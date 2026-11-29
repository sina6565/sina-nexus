# SINA Creative Intelligence Platform (Research Prototype)

A single platform containing two independent product modules:

1. **Video Assurance** — continuity, director controls, production QC, rights-risk screening, and client delivery.
2. **FMV Ad Optimizer** — interactive-film branch analytics, creative experiments, and CAC/LTV guardrails.

Both modules share one web shell, API, identity boundary, project model, event model, and persistence layer. They remain independently deployable modules within this monorepo.

## Status
Research scaffold only. No production authentication, external model provider, legal clearance, ad-platform integration, or billing is enabled. Rights screening is risk triage, not legal advice or a guarantee of clearance. Camera/lens controls are normalized creative instructions; actual support depends on each generation provider.

## Layout
```
apps/
  api/                 HTTP API and module routing
  web/                 Shared dashboard shell
packages/
  contracts/           Shared request/response types
  core/                 Shared project/event primitives
modules/
  video-assurance/     Continuity, QC and rights-risk services
  fmv-optimizer/       Branch metrics and campaign guardrails
infra/
  db/schema.sql        Shared PostgreSQL schema
  Dockerfile
docs/
  ARCHITECTURE.md
  API.md
tests/
  smoke.mjs
```

## Quick start
Requires Node.js 20+ and npm.

```bash
npm install
npm run dev
```

API listens on `http://localhost:8787`; web shell on `http://localhost:5173`. The prototype runs without a database; persistence is represented by the SQL schema and is not silently simulated.

## API
- `GET /health`
- `GET /api/v1/modules`
- `POST /api/v1/video-assurance/analyze`
- `POST /api/v1/fmv/optimize`

## Research gates before production
- Benchmark shot-to-shot identity, wardrobe, environment and lighting consistency on a fixed test set.
- Verify provider camera-control semantics rather than assuming prompt text equals physical camera control.
- Validate rights/provenance signals and false-positive/false-negative rates with human review.
- Validate FMV attribution, experiment design, sample size and incrementality.
- Complete privacy, security, licensing, cost and retention reviews.
- Add real auth, database migrations, queueing, observability and deployment only after owner approval.

All market-size, download, conversion, revenue, CAC and LTV figures supplied in discussion remain **unverified hypotheses** until sourced.

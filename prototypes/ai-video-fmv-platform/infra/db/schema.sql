CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY,
  name TEXT NOT NULL,
  module TEXT NOT NULL CHECK (module IN ('video-assurance','fmv-optimizer')),
  owner_id TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS project_events (
  id UUID PRIMARY KEY,
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL,
  payload JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS project_events_project_created_idx ON project_events(project_id, created_at DESC);
CREATE TABLE IF NOT EXISTS video_shots (
  id UUID PRIMARY KEY,
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  shot_order INTEGER NOT NULL,
  continuity_data JSONB NOT NULL DEFAULT '{}',
  UNIQUE(project_id, shot_order)
);
CREATE TABLE IF NOT EXISTS fmv_variants (
  id UUID PRIMARY KEY,
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  variant_key TEXT NOT NULL,
  metrics JSONB NOT NULL DEFAULT '{}',
  UNIQUE(project_id, variant_key)
);
-- Authentication and tenant isolation policies must be added before production use.

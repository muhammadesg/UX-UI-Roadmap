/*
# Create UX/UI Roadmap tables (single-tenant, no auth)

1. New Tables
- `phases`: stores each roadmap phase (label, title, duration, color, outcome, completion state)
- `tasks`: stores learn/practice items belonging to a phase

2. Columns
- `phases.id` uuid PK
- `phases.number` int — display order
- `phases.label` text — e.g. "Phase 1"
- `phases.title` text — e.g. "Foundations"
- `phases.duration` text — e.g. "1–2 months"
- `phases.color` text — hex color for the phase accent
- `phases.outcome` text — outcome description
- `phases.outcome_icon` text — icon key (trophy, monitor, etc.)
- `phases.icon_bg` text — tailwind bg class for the outcome icon
- `phases.completed` bool default false — whether the user has completed this phase
- `phases.created_at` timestamptz

- `tasks.id` uuid PK
- `tasks.phase_id` uuid FK → phases.id ON DELETE CASCADE
- `tasks.text` text — the task description
- `tasks.type` text — 'learn' or 'practice'
- `tasks.sort_order` int — ordering within a phase+type group
- `tasks.created_at` timestamptz

3. Security
- RLS enabled on both tables.
- Single-tenant (no sign-in): anon + authenticated have full CRUD.
*/

CREATE TABLE IF NOT EXISTS phases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  number int NOT NULL DEFAULT 0,
  label text NOT NULL DEFAULT '',
  title text NOT NULL DEFAULT '',
  duration text NOT NULL DEFAULT '',
  color text NOT NULL DEFAULT '#a78bfa',
  outcome text NOT NULL DEFAULT '',
  outcome_icon text NOT NULL DEFAULT 'trophy',
  icon_bg text NOT NULL DEFAULT 'bg-violet-900/60',
  completed boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE phases ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_phases" ON phases;
CREATE POLICY "anon_select_phases" ON phases FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_phases" ON phases;
CREATE POLICY "anon_insert_phases" ON phases FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_phases" ON phases;
CREATE POLICY "anon_update_phases" ON phases FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_phases" ON phases;
CREATE POLICY "anon_delete_phases" ON phases FOR DELETE
  TO anon, authenticated USING (true);

CREATE TABLE IF NOT EXISTS tasks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  phase_id uuid NOT NULL REFERENCES phases(id) ON DELETE CASCADE,
  text text NOT NULL DEFAULT '',
  type text NOT NULL DEFAULT 'learn',
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_tasks" ON tasks;
CREATE POLICY "anon_select_tasks" ON tasks FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_tasks" ON tasks;
CREATE POLICY "anon_insert_tasks" ON tasks FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_tasks" ON tasks;
CREATE POLICY "anon_update_tasks" ON tasks FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_tasks" ON tasks;
CREATE POLICY "anon_delete_tasks" ON tasks FOR DELETE
  TO anon, authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_tasks_phase_id ON tasks(phase_id);
CREATE INDEX IF NOT EXISTS idx_tasks_type_order ON tasks(phase_id, type, sort_order);

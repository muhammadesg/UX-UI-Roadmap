export interface PhaseRow {
  id: string;
  number: number;
  label: string;
  title: string;
  duration: string;
  color: string;
  outcome: string;
  outcome_icon: string;
  icon_bg: string;
  completed: boolean;
}

export interface TaskRow {
  id: string;
  phase_id: string;
  text: string;
  type: "learn" | "practice";
  sort_order: number;
}

export interface PhaseWithTasks extends PhaseRow {
  tasks: TaskRow[];
}

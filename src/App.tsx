import { useState, useRef, useEffect } from "react";
import {
  Trophy,
  Monitor,
  Users,
  Rocket,
  Briefcase,
  Crown,
  Check,
  Star,
  Lock,
  RotateCcw,
  Sparkles,
  Plus,
  Trash2,
  Pencil,
  X,
  Loader2,
} from "lucide-react";
import { phases as staticPhases, tools, principles } from "@/data/roadmap";
import { useRoadmap } from "@/hooks/useRoadmap";
import { useAnimatedValue } from "@/hooks/useAnimatedValue";
import type { PhaseWithTasks } from "@/lib/types";

/* ---------- helpers ---------- */

function OutcomeIcon({ icon, bg }: { icon: string; bg: string }) {
  const cls = "w-8 h-8 text-white";
  const iconEl =
    icon === "trophy" ? <Trophy className={cls} /> :
    icon === "monitor" ? <Monitor className={cls} /> :
    icon === "users" ? <Users className={cls} /> :
    icon === "rocket" ? <Rocket className={cls} /> :
    icon === "briefcase" ? <Briefcase className={cls} /> :
    <Crown className={cls} />;

  return (
    <div className={`${bg} rounded-xl p-3 w-14 h-14 flex items-center justify-center flex-shrink-0`}>
      {iconEl}
    </div>
  );
}

function ToolIcon({ icon, color }: { icon: string; color: string }) {
  if (icon === "figma") {
    return (
      <svg viewBox="0 0 38 57" className="w-8 h-8" fill="none">
        <path d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5z" fill="#1abcfe" />
        <path d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 9.5z" fill="#0acf83" />
        <path d="M19 0H9.5A9.5 9.5 0 0 0 9.5 19H19z" fill="#0acf83" />
        <path d="M19 0h9.5a9.5 9.5 0 0 1 0 19H19z" fill="#ff7262" />
        <path d="M19 19h9.5a9.5 9.5 0 0 1 0 19H19z" fill="#f24e1e" />
      </svg>
    );
  }
  if (icon === "notion") {
    return (
      <div className="w-8 h-8 bg-white rounded flex items-center justify-center text-black font-bold text-sm">N</div>
    );
  }
  return (
    <div
      className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-xs"
      style={{ background: color }}
    >
      {icon.charAt(0).toUpperCase()}
    </div>
  );
}

/** Inline-editable text: click to edit, Enter/blur to save, Esc to cancel. */
function EditableText({
  value,
  onSave,
  className = "",
  placeholder = "",
  multiline = false,
}: {
  value: string;
  onSave: (v: string) => void;
  className?: string;
  placeholder?: string;
  multiline?: boolean;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const inputRef = useRef<HTMLTextAreaElement | HTMLInputElement>(null);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  const commit = () => {
    const trimmed = draft.trim();
    if (trimmed !== value) onSave(trimmed);
    setEditing(false);
  };

  const cancel = () => {
    setDraft(value);
    setEditing(false);
  };

  if (editing) {
    return multiline ? (
      <textarea
        ref={inputRef as React.RefObject<HTMLTextAreaElement>}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); commit(); }
          if (e.key === "Escape") cancel();
        }}
        className={`${className} bg-transparent border border-violet-500/60 rounded px-1 -mx-1 outline-none resize-none`}
        rows={2}
      />
    ) : (
      <input
        ref={inputRef as React.RefObject<HTMLInputElement>}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === "Enter") commit();
          if (e.key === "Escape") cancel();
        }}
        className={`${className} bg-transparent border border-violet-500/60 rounded px-1 -mx-1 outline-none`}
      />
    );
  }

  return (
    <span
      onClick={() => { setDraft(value); setEditing(true); }}
      className={`${className} cursor-text hover:bg-white/5 rounded px-1 -mx-1 transition-colors ${!value ? "text-gray-600 italic" : ""}`}
      title="Click to edit"
    >
      {value || placeholder}
    </span>
  );
}

/* ---------- task list ---------- */

function TaskList({
  phase,
  type,
  onAdd,
  onUpdate,
  onDelete,
}: {
  phase: PhaseWithTasks;
  type: "learn" | "practice";
  onAdd: (phaseId: string, type: "learn" | "practice") => void;
  onUpdate: (id: string, patch: { text: string }) => void;
  onDelete: (id: string) => void;
}) {
  const tasks = phase.tasks.filter((t) => t.type === type);
  const isLearn = type === "learn";

  return (
    <div className="flex flex-col h-full">
      <ul className="space-y-1.5 flex-1">
        {tasks.map((task) => (
          <li key={task.id} className="group flex items-start gap-2 text-gray-300 text-sm">
            {isLearn ? (
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: phase.completed ? phase.color : "#6b7280" }} />
            ) : (
              <Check className="w-4 h-4 mt-0.5 shrink-0" style={{ color: phase.color }} />
            )}
            <EditableText
              value={task.text}
              onSave={(text) => onUpdate(task.id, { text })}
              className="flex-1 leading-snug"
              placeholder="Task..."
            />
            <button
              onClick={() => onDelete(task.id)}
              className="opacity-0 group-hover:opacity-100 text-gray-600 hover:text-rose-400 transition-all shrink-0 mt-0.5"
              title="Delete task"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </li>
        ))}
      </ul>
      <button
        onClick={() => onAdd(phase.id, type)}
        className="mt-2 flex items-center gap-1 text-xs text-gray-500 hover:text-white transition-colors"
      >
        <Plus className="w-3.5 h-3.5" />
        Add {isLearn ? "learning" : "practice"} item
      </button>
    </div>
  );
}

/* ---------- phase row ---------- */

function PhaseRow({
  phase,
  index,
  total,
  unlocked,
  onToggleComplete,
  onUpdatePhase,
  onDeletePhase,
  onAddTask,
  onUpdateTask,
  onDeleteTask,
}: {
  phase: PhaseWithTasks;
  index: number;
  total: number;
  unlocked: boolean;
  onToggleComplete: (id: string, completed: boolean) => void;
  onUpdatePhase: (id: string, patch: Partial<PhaseWithTasks>) => void;
  onDeletePhase: (id: string) => void;
  onAddTask: (phaseId: string, type: "learn" | "practice") => void;
  onUpdateTask: (id: string, patch: { text: string }) => void;
  onDeleteTask: (id: string) => void;
}) {
  const done = phase.completed;
  const [confirmDelete, setConfirmDelete] = useState(false);

  return (
    <div className="flex gap-3 items-start">
      {/* Timeline node */}
      <div className="hidden md:flex flex-col items-center mt-6 flex-shrink-0 relative">
        <button
          onClick={() => unlocked && onToggleComplete(phase.id, !done)}
          disabled={!unlocked}
          className="relative w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300"
          style={{
            background: done ? phase.color : unlocked ? "#111128" : "#0d0d1a",
            border: `2px solid ${done ? phase.color : unlocked ? phase.color + "88" : "#333355"}`,
            boxShadow: done ? `0 0 12px ${phase.color}aa` : "none",
            cursor: unlocked ? "pointer" : "not-allowed",
          }}
          title={unlocked ? (done ? "Mark as not done" : "Mark as complete") : "Complete the previous phase first"}
        >
          {done ? (
            <Check className="w-4 h-4 text-white" strokeWidth={3} />
          ) : unlocked ? (
            <span className="text-xs font-bold" style={{ color: phase.color }}>{phase.number}</span>
          ) : (
            <Lock className="w-3 h-3 text-gray-600" />
          )}
          {unlocked && !done && (
            <span className="absolute inset-0 rounded-full animate-ping opacity-30" style={{ background: phase.color }} />
          )}
        </button>
      </div>

      {/* Phase label card */}
      <div
        className="hidden md:flex flex-col justify-between rounded-2xl border p-4 w-44 shrink-0 min-h-[100px] transition-all duration-300"
        style={{
          borderColor: done ? phase.color : phase.color + "40",
          background: done ? "#111128" : "#111128",
          boxShadow: done ? `0 0 0 1px ${phase.color}55` : "none",
        }}
      >
        <div>
          <p className="text-xs font-bold mb-1" style={{ color: phase.color }}>{phase.label}</p>
          <EditableText
            value={phase.title}
            onSave={(title) => onUpdatePhase(phase.id, { title })}
            className="text-white font-bold text-base leading-tight block"
            placeholder="Phase title"
          />
          <EditableText
            value={phase.duration}
            onSave={(duration) => onUpdatePhase(phase.id, { duration })}
            className="text-xs mt-1 block"
            placeholder="Duration"
          />
          <p className="text-[10px] mt-0.5" style={{ color: phase.color + "99" }}>{phase.duration ? "" : ""}</p>
        </div>
        {total > 1 && (
          <div className="mt-2">
            {confirmDelete ? (
              <div className="flex items-center gap-1">
                <button
                  onClick={() => onDeletePhase(phase.id)}
                  className="text-[10px] text-rose-400 hover:text-rose-300 font-semibold"
                >
                  Confirm?
                </button>
                <button onClick={() => setConfirmDelete(false)} className="text-[10px] text-gray-500 hover:text-white">
                  <X className="w-3 h-3" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setConfirmDelete(true)}
                className="text-[10px] text-gray-600 hover:text-rose-400 transition-colors flex items-center gap-1"
              >
                <Trash2 className="w-3 h-3" /> Delete phase
              </button>
            )}
          </div>
        )}
      </div>

      {/* Mobile phase header */}
      <div className="md:hidden flex items-center gap-2 mb-2 w-full">
        <button
          onClick={() => unlocked && onToggleComplete(phase.id, !done)}
          disabled={!unlocked}
          className="w-6 h-6 rounded-full flex items-center justify-center shrink-0"
          style={{
            background: done ? phase.color : "#111128",
            border: `2px solid ${done ? phase.color : phase.color + "88"}`,
          }}
        >
          {done ? <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} /> : <span className="text-[10px] font-bold" style={{ color: phase.color }}>{phase.number}</span>}
        </button>
        <EditableText
          value={phase.title}
          onSave={(title) => onUpdatePhase(phase.id, { title })}
          className="font-bold text-base"
          placeholder="Phase title"
        />
        <EditableText
          value={phase.duration}
          onSave={(duration) => onUpdatePhase(phase.id, { duration })}
          className="text-xs ml-auto"
          placeholder="Duration"
        />
      </div>

      {/* Cards row */}
      <div className="flex-1 grid md:grid-cols-[1fr_1fr_220px] gap-3">
        {/* What to learn */}
        <div
          className="border rounded-2xl p-4 transition-all duration-300"
          style={{
            background: "#111128",
            borderColor: done ? phase.color + "55" : "rgba(255,255,255,0.08)",
          }}
        >
          <p className="text-xs font-semibold text-gray-400 mb-2 md:hidden">What to learn</p>
          <TaskList phase={phase} type="learn" onAdd={onAddTask} onUpdate={onUpdateTask} onDelete={onDeleteTask} />
        </div>

        {/* Practice */}
        <div
          className="border rounded-2xl p-4 transition-all duration-300"
          style={{
            background: "#111128",
            borderColor: done ? phase.color + "55" : "rgba(255,255,255,0.08)",
          }}
        >
          <p className="text-xs font-semibold text-gray-400 mb-2 md:hidden">Practice</p>
          <TaskList phase={phase} type="practice" onAdd={onAddTask} onUpdate={onUpdateTask} onDelete={onDeleteTask} />
        </div>

        {/* Outcome */}
        <div
          className="border rounded-2xl p-4 flex flex-col gap-3 transition-all duration-300"
          style={{
            background: "#111128",
            borderColor: done ? phase.color + "55" : "rgba(255,255,255,0.08)",
          }}
        >
          <p className="text-xs font-semibold text-gray-400 md:hidden">Outcome</p>
          <OutcomeIcon icon={phase.outcome_icon} bg={phase.icon_bg} />
          <EditableText
            value={phase.outcome}
            onSave={(outcome) => onUpdatePhase(phase.id, { outcome })}
            className="text-gray-300 text-sm leading-relaxed"
            placeholder="Outcome..."
            multiline
          />
        </div>
      </div>
    </div>
  );
}

/* ---------- main app ---------- */

export default function App() {
  const {
    phases,
    loading,
    error,
    updatePhase,
    togglePhaseComplete,
    addPhase,
    deletePhase,
    addTask,
    updateTask,
    deleteTask,
    resetProgress,
  } = useRoadmap();

  const completedCount = phases.filter((p) => p.completed).length;
  const percent = phases.length > 0 ? Math.round((completedCount / phases.length) * 100) : 0;
  const animatedPercent = useAnimatedValue(percent);

  const isUnlocked = (idx: number) => idx === 0 || phases[idx - 1].completed;

  return (
    <div className="min-h-screen bg-[#0d0d1a] text-white font-sans">
      {/* Header */}
      <div className="max-w-6xl mx-auto px-6 pt-10 pb-6">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-4 mb-2">
              <h1 className="text-4xl md:text-5xl font-black">
                <span className="text-violet-400">UX/UI</span>{" "}
                <span className="text-white">Learning Roadmap</span>
              </h1>
              <span className="bg-violet-600 text-white text-sm font-bold px-4 py-1.5 rounded-full whitespace-nowrap">
                12–24 Months
              </span>
            </div>
            <p className="text-gray-400 text-base mt-1">
              From beginner to job-ready (and beyond) — practical, focused and realistic.
            </p>
          </div>
          <div className="md:text-right max-w-xs shrink-0">
            <p className="text-gray-300 text-sm leading-relaxed">
              <span className="text-amber-400 font-bold">Goal:</span> Become a confident, professional
              UX/UI designer with real projects and portfolio.
            </p>
          </div>
        </div>
      </div>

      {/* Overall progress bar */}
      <div className="max-w-6xl mx-auto px-6 mb-8">
        <div className="bg-[#111128] border border-white/10 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-violet-400" />
              <h2 className="text-white font-bold text-base">Your Progress</h2>
              <span className="text-gray-500 text-sm hidden sm:inline">— click a phase node to mark it complete</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-2xl font-black tabular-nums" style={{
                color: percent === 100 ? "#2dd4bf" : "#a78bfa",
              }}>
                {Math.round(animatedPercent)}%
              </span>
              <button
                onClick={resetProgress}
                className="flex items-center gap-1.5 text-gray-400 hover:text-white text-xs font-medium transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>
          </div>
          <div className="relative h-3 bg-[#1a1a35] rounded-full overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 rounded-full"
              style={{
                width: `${animatedPercent}%`,
                background: "linear-gradient(90deg, #a78bfa 0%, #60a5fa 25%, #2dd4bf 50%, #f59e0b 75%, #f43f5e 100%)",
                boxShadow: percent > 0 ? "0 0 12px rgba(167,139,250,0.6)" : "none",
              }}
            />
            {percent > 0 && percent < 100 && (
              <div
                className="absolute inset-y-0 w-16 opacity-40"
                style={{
                  left: `${Math.max(0, animatedPercent - 8)}%`,
                  background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)",
                }}
              />
            )}
          </div>
          <div className="flex justify-between mt-2 text-[11px] text-gray-500">
            <span>{completedCount} of {phases.length} phases complete</span>
            <span>{percent === 100 ? "Roadmap complete — you did it!" : `${phases.length - completedCount} phases remaining`}</span>
          </div>
        </div>
      </div>

      {/* Error banner */}
      {error && (
        <div className="max-w-6xl mx-auto px-6 mb-4">
          <div className="bg-rose-950/50 border border-rose-500/40 rounded-xl px-4 py-3 text-rose-300 text-sm">
            {error}
          </div>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="max-w-6xl mx-auto px-6 py-20 flex flex-col items-center gap-3 text-gray-400">
          <Loader2 className="w-8 h-8 animate-spin text-violet-400" />
          <p>Loading your roadmap...</p>
        </div>
      )}

      {/* Column Headers */}
      {!loading && phases.length > 0 && (
        <div className="max-w-6xl mx-auto px-6 mb-4">
          <div className="grid grid-cols-[180px_1fr_1fr_220px] gap-3 items-end pl-10 hidden md:grid">
            <div />
            <p className="text-white font-semibold text-sm text-center">What to learn</p>
            <p className="text-white font-semibold text-sm text-center">Practice (show real progress)</p>
            <p className="text-white font-semibold text-sm text-center">Outcome</p>
          </div>
        </div>
      )}

      {/* Phases */}
      {!loading && phases.length > 0 && (
        <div className="max-w-6xl mx-auto px-6 pb-6">
          <div className="relative">
            {/* Timeline track */}
            <div className="absolute left-[14px] top-6 bottom-6 w-1 bg-[#1a1a35] rounded-full hidden md:block" />
            <div
              className="absolute left-[14px] top-6 w-1 rounded-full hidden md:block"
              style={{
                height: `calc((100% - 48px) * ${animatedPercent / 100})`,
                background: "linear-gradient(180deg, #a78bfa 0%, #60a5fa 20%, #2dd4bf 40%, #f59e0b 60%, #f43f5e 80%, #c084fc 100%)",
                boxShadow: "0 0 10px rgba(167,139,250,0.5)",
              }}
            />

            <div className="flex flex-col gap-4">
              {phases.map((phase, idx) => (
                <PhaseRow
                  key={phase.id}
                  phase={phase}
                  index={idx}
                  total={phases.length}
                  unlocked={isUnlocked(idx)}
                  onToggleComplete={togglePhaseComplete}
                  onUpdatePhase={updatePhase}
                  onDeletePhase={deletePhase}
                  onAddTask={addTask}
                  onUpdateTask={updateTask}
                  onDeleteTask={deleteTask}
                />
              ))}
            </div>
          </div>

          {/* Add phase button */}
          <div className="mt-4 pl-10 hidden md:block">
            <button
              onClick={addPhase}
              className="flex items-center gap-2 text-sm text-gray-400 hover:text-white border border-dashed border-white/20 hover:border-violet-500/50 rounded-xl px-4 py-3 transition-all"
            >
              <Plus className="w-4 h-4" />
              Add new phase
            </button>
          </div>
          <div className="mt-4 md:hidden">
            <button
              onClick={addPhase}
              className="w-full flex items-center justify-center gap-2 text-sm text-gray-400 hover:text-white border border-dashed border-white/20 hover:border-violet-500/50 rounded-xl px-4 py-3 transition-all"
            >
              <Plus className="w-4 h-4" />
              Add new phase
            </button>
          </div>
        </div>
      )}

      {/* Empty state */}
      {!loading && phases.length === 0 && !error && (
        <div className="max-w-6xl mx-auto px-6 py-20 text-center text-gray-400">
          <p className="mb-4">No phases yet.</p>
          <button
            onClick={addPhase}
            className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white font-semibold px-5 py-2.5 rounded-xl transition-colors"
          >
            <Plus className="w-4 h-4" />
            Create your first phase
          </button>
        </div>
      )}

      {/* Bottom sections */}
      <div className="max-w-6xl mx-auto px-6 pb-12">
        <div className="grid md:grid-cols-3 gap-4">
          {/* Essential Tools */}
          <div className="bg-[#111128] border border-white/10 rounded-2xl p-6">
            <h3 className="text-white font-bold text-lg mb-5">Essential Tools</h3>
            <div className="grid grid-cols-3 gap-4">
              {tools.map((tool) => (
                <div key={tool.name} className="flex flex-col items-center gap-2">
                  <div className="w-14 h-14 bg-[#1a1a35] rounded-2xl flex items-center justify-center">
                    <ToolIcon icon={tool.icon} color={tool.color} />
                  </div>
                  <div className="text-center">
                    <p className="text-white text-xs font-semibold">{tool.name}</p>
                    <p className="text-gray-500 text-[10px]">{tool.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Key Principles */}
          <div className="bg-[#111128] border border-white/10 rounded-2xl p-6">
            <h3 className="text-white font-bold text-lg mb-4">Key Principles to Follow</h3>
            <ul className="space-y-3">
              {principles.map((p, i) => (
                <li key={i} className="flex items-start gap-2 text-gray-300 text-sm">
                  <Check className="w-4 h-4 mt-0.5 shrink-0 text-teal-400" />
                  {p}
                </li>
              ))}
            </ul>
          </div>

          {/* 2-Year Goal */}
          <div className="bg-[#1a0a3e] border border-violet-500/40 rounded-2xl p-6 flex flex-col gap-4">
            <h3 className="text-white font-bold text-lg">Your 2-Year Goal</h3>
            <div className="flex items-center justify-center">
              <div className="bg-violet-800/60 rounded-xl p-4 w-16 h-16 flex items-center justify-center">
                <Star className="w-8 h-8 text-violet-300" />
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              A strong portfolio with 3–5 case studies, confidence in the full design process,
              and skills ready for real industry work.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-white/10 py-6 text-center">
        <p className="text-gray-400 text-sm">
          Start today. Be consistent. Build. Improve. Share.{" "}
          <span className="text-white font-medium">
            You'll be a great UX/UI designer in 1–2 years.
          </span>{" "}
          <span className="text-rose-400">♥</span>
        </p>
      </div>
    </div>
  );
}

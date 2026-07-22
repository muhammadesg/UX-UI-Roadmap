import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import type { PhaseRow, TaskRow, PhaseWithTasks } from "@/lib/types";

export function useRoadmap() {
  const [phases, setPhases] = useState<PhaseWithTasks[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);

    const [phaseRes, taskRes] = await Promise.all([
      supabase.from("phases").select("*").order("number"),
      supabase.from("tasks").select("*").order("sort_order"),
    ]);

    if (phaseRes.error) {
      setError(phaseRes.error.message);
      setLoading(false);
      return;
    }
    if (taskRes.error) {
      setError(taskRes.error.message);
      setLoading(false);
      return;
    }

    const phaseRows = (phaseRes.data as PhaseRow[]) || [];
    const taskRows = (taskRes.data as TaskRow[]) || [];

    const combined: PhaseWithTasks[] = phaseRows.map((p) => ({
      ...p,
      tasks: taskRows.filter((t) => t.phase_id === p.id),
    }));

    setPhases(combined);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  // ---- Phase mutations ----

  const updatePhase = useCallback(async (id: string, patch: Partial<PhaseRow>) => {
    setPhases((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    );
    const { error } = await supabase.from("phases").update(patch).eq("id", id);
    if (error) {
      setError(error.message);
      fetchAll();
    }
  }, [fetchAll]);

  const togglePhaseComplete = useCallback(async (id: string, completed: boolean) => {
    await updatePhase(id, { completed });
  }, [updatePhase]);

  const addPhase = useCallback(async () => {
    const maxNum = phases.length > 0 ? Math.max(...phases.map((p) => p.number)) : 0;
    const newPhase: Partial<PhaseRow> = {
      number: maxNum + 1,
      label: `Phase ${maxNum + 1}`,
      title: "New Phase",
      duration: "",
      color: "#a78bfa",
      outcome: "",
      outcome_icon: "trophy",
      icon_bg: "bg-violet-900/60",
      completed: false,
    };
    const { data, error } = await supabase.from("phases").insert(newPhase).select("*").single();
    if (error) {
      setError(error.message);
      return;
    }
    setPhases((prev) => [...prev, { ...(data as PhaseRow), tasks: [] }]);
  }, [phases]);

  const deletePhase = useCallback(async (id: string) => {
    setPhases((prev) => prev.filter((p) => p.id !== id));
    const { error } = await supabase.from("phases").delete().eq("id", id);
    if (error) {
      setError(error.message);
      fetchAll();
    }
  }, [fetchAll]);

  // ---- Task mutations ----

  const addTask = useCallback(async (phaseId: string, type: "learn" | "practice") => {
    const phase = phases.find((p) => p.id === phaseId);
    const sameType = phase?.tasks.filter((t) => t.type === type) ?? [];
    const sortOrder = sameType.length > 0 ? Math.max(...sameType.map((t) => t.sort_order)) + 1 : 0;

    const { data, error } = await supabase
      .from("tasks")
      .insert({ phase_id: phaseId, text: "New task", type, sort_order: sortOrder })
      .select("*")
      .single();

    if (error) {
      setError(error.message);
      return;
    }
    setPhases((prev) =>
      prev.map((p) =>
        p.id === phaseId ? { ...p, tasks: [...p.tasks, data as TaskRow] } : p,
      ),
    );
  }, [phases]);

  const updateTask = useCallback(async (id: string, patch: Partial<TaskRow>) => {
    setPhases((prev) =>
      prev.map((p) => ({
        ...p,
        tasks: p.tasks.map((t) => (t.id === id ? { ...t, ...patch } : t)),
      })),
    );
    const { error } = await supabase.from("tasks").update(patch).eq("id", id);
    if (error) {
      setError(error.message);
      fetchAll();
    }
  }, [fetchAll]);

  const deleteTask = useCallback(async (id: string) => {
    setPhases((prev) =>
      prev.map((p) => ({
        ...p,
        tasks: p.tasks.filter((t) => t.id !== id),
      })),
    );
    const { error } = await supabase.from("tasks").delete().eq("id", id);
    if (error) {
      setError(error.message);
      fetchAll();
    }
  }, [fetchAll]);

  const resetProgress = useCallback(async () => {
    setPhases((prev) => prev.map((p) => ({ ...p, completed: false })));
    const { error } = await supabase.from("phases").update({ completed: false }).neq("id", "00000000-0000-0000-0000-000000000000");
    if (error) {
      setError(error.message);
      fetchAll();
    }
  }, [fetchAll]);

  return {
    phases,
    loading,
    error,
    fetchAll,
    updatePhase,
    togglePhaseComplete,
    addPhase,
    deletePhase,
    addTask,
    updateTask,
    deleteTask,
    resetProgress,
  };
}

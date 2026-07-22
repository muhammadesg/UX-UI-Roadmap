import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "uxui-roadmap-progress";

export function useProgress(totalPhases: number) {
  const [completed, setCompleted] = useState<Set<number>>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) return new Set(JSON.parse(stored) as number[]);
    } catch {
      /* ignore */
    }
    return new Set();
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...completed]));
    } catch {
      /* ignore */
    }
  }, [completed]);

  const toggle = useCallback((n: number) => {
    setCompleted((prev) => {
      const next = new Set(prev);
      if (next.has(n)) next.delete(n);
      else next.add(n);
      return next;
    });
  }, []);

  const reset = useCallback(() => setCompleted(new Set()), []);

  const percent = Math.round((completed.size / totalPhases) * 100);

  return { completed, toggle, reset, percent };
}

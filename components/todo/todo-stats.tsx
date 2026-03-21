"use client";

import type { FilterType } from "@/hooks/use-todo";

interface TodoStatsProps {
  total: number;
  completed: number;
  filter: FilterType;
  onFilterChange: (f: FilterType) => void;
  onClearCompleted: () => void;
}

const FILTERS: { value: FilterType; label: string }[] = [
  { value: "all", label: "全部" },
  { value: "active", label: "进行中" },
  { value: "completed", label: "已完成" },
];

export function TodoStats({
  total,
  completed,
  filter,
  onFilterChange,
  onClearCompleted,
}: TodoStatsProps) {
  const remaining = total - completed;

  return (
    <div className="flex flex-col gap-4">
      {/* Progress */}
      <div className="flex flex-col gap-2">
        <div className="flex justify-between text-xs font-sans">
          <span className="text-todo-muted">
            {completed} / {total} 已完成
          </span>
          <span className="text-todo-accent font-medium">
            {total > 0 ? Math.round((completed / total) * 100) : 0}%
          </span>
        </div>
        <div className="w-full h-1.5 bg-todo-border rounded-full overflow-hidden">
          <div
            className="h-full bg-todo-accent rounded-full transition-all duration-500"
            style={{ width: `${total > 0 ? (completed / total) * 100 : 0}%` }}
            role="progressbar"
            aria-valuenow={completed}
            aria-valuemin={0}
            aria-valuemax={total}
          />
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex gap-1 bg-todo-card border border-todo-border rounded-lg p-1">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => onFilterChange(f.value)}
              className={`px-3 py-1 rounded-md text-xs font-medium font-sans transition-colors ${
                filter === f.value
                  ? "bg-todo-accent text-white"
                  : "text-todo-muted hover:text-todo-text"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        {completed > 0 && (
          <button
            onClick={onClearCompleted}
            className="text-xs text-todo-muted hover:text-todo-danger transition-colors font-sans"
          >
            清除已完成
          </button>
        )}
      </div>

      {/* Remaining */}
      {remaining > 0 && (
        <p className="text-todo-muted text-xs font-sans">
          还剩 <span className="text-todo-text font-semibold">{remaining}</span> 项任务未完成
        </p>
      )}
    </div>
  );
}

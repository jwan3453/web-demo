"use client";

import { useState, type KeyboardEvent } from "react";

interface TodoInputProps {
  onAdd: (text: string) => void;
}

export function TodoInput({ onAdd }: TodoInputProps) {
  const [value, setValue] = useState("");

  const handleAdd = () => {
    if (value.trim()) {
      onAdd(value);
      setValue("");
    }
  };

  const handleKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleAdd();
  };

  return (
    <div className="flex gap-3 items-center bg-todo-card border border-todo-border rounded-xl px-4 py-3 shadow-sm">
      <button
        onClick={handleAdd}
        aria-label="添加任务"
        className="w-6 h-6 rounded-full border-2 border-todo-accent flex items-center justify-center flex-shrink-0 hover:bg-todo-accent/10 transition-colors"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-3 h-3 text-todo-accent"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={3}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
      </button>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKey}
        placeholder="添加新任务…"
        className="flex-1 bg-transparent text-todo-text placeholder:text-todo-muted text-sm outline-none font-sans"
        aria-label="新任务输入"
      />
    </div>
  );
}

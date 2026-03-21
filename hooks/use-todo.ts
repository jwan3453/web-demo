"use client";

import { useState } from "react";

export type FilterType = "all" | "active" | "completed";

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
}

export function useTodo() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: "1", text: "完成项目文档", completed: false, createdAt: new Date() },
    { id: "2", text: "回复重要邮件", completed: true, createdAt: new Date() },
    { id: "3", text: "准备周会议题", completed: false, createdAt: new Date() },
  ]);
  const [filter, setFilter] = useState<FilterType>("all");

  const addTodo = (text: string) => {
    if (!text.trim()) return;
    setTodos((prev) => [
      {
        id: crypto.randomUUID(),
        text: text.trim(),
        completed: false,
        createdAt: new Date(),
      },
      ...prev,
    ]);
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((t) => !t.completed));
  };

  const filteredTodos = todos.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  return {
    todos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
    filteredTodos,
  };
}

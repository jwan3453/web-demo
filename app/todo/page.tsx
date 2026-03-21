"use client";

import { TodoHeader } from "@/components/todo/todo-header";
import { TodoInput } from "@/components/todo/todo-input";
import { TodoList } from "@/components/todo/todo-list";
import { TodoStats } from "@/components/todo/todo-stats";
import { useTodo } from "@/hooks/use-todo";

export default function TodoPage() {
  const {
    todos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
    filteredTodos,
  } = useTodo();

  return (
    <main className="min-h-screen bg-todo-bg font-sans px-4 py-12">
      <div className="max-w-2xl mx-auto flex flex-col gap-8">
        <TodoHeader />
        <TodoInput onAdd={addTodo} />
        <TodoStats
          total={todos.length}
          completed={todos.filter((t) => t.completed).length}
          filter={filter}
          onFilterChange={setFilter}
          onClearCompleted={clearCompleted}
        />
        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
        />
        {todos.length === 0 && (
          <p className="text-center text-todo-muted text-sm mt-4">
            还没有任务，添加一个开始吧！
          </p>
        )}
      </div>
    </main>
  );
}

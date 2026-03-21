export function TodoHeader() {
  const today = new Date();
  const formatted = today.toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
  });

  return (
    <header className="flex flex-col gap-1">
      <p className="text-todo-muted text-sm font-sans">{formatted}</p>
      <h1 className="text-todo-text text-4xl font-bold font-sans tracking-tight text-balance">
        我的任务
      </h1>
    </header>
  );
}

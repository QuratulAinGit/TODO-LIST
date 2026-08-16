import { useMemo, useState } from "react";
import Header from "./components/Header.jsx";
import TodoInput from "./components/TodoInput.jsx";
import TodoList from "./components/TodoList.jsx";
import Stats from "./components/Stats.jsx";
import { useTodos } from "./hooks/useTodos.js";
import "./styles/App.css";

export default function App() {
  const { todos, addTodo, toggleTodo, removeTodo, editTodo, clearCompleted } =
    useTodos();
  const [filter, setFilter] = useState("all");

  const visibleTodos = useMemo(() => {
    if (filter === "active") return todos.filter((todo) => !todo.done);
    if (filter === "done") return todos.filter((todo) => todo.done);
    return todos;
  }, [todos, filter]);

  const remaining = todos.filter((todo) => !todo.done).length;
  const hasCompleted = todos.some((todo) => todo.done);

  return (
    <main className="ledger-sheet">
      <Header />
      <TodoInput onAdd={addTodo} />

      {todos.length > 0 && (
        <Stats
          total={todos.length}
          remaining={remaining}
          filter={filter}
          onFilterChange={setFilter}
          onClearCompleted={clearCompleted}
          hasCompleted={hasCompleted}
        />
      )}

      <TodoList
        todos={visibleTodos}
        filter={filter}
        onToggle={toggleTodo}
        onRemove={removeTodo}
        onEdit={editTodo}
      />

      <footer className="ledger-sheet__footer">
        Kept in this browser only — nothing leaves your device.
      </footer>
    </main>
  );
}

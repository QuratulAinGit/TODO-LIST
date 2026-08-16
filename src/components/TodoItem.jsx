import { useEffect, useRef, useState } from "react";
import "../styles/TodoItem.css";

export default function TodoItem({ todo, index, onToggle, onRemove, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [isEditing]);

  function commitEdit() {
    if (draft.trim()) {
      onEdit(todo.id, draft);
    } else {
      setDraft(todo.text);
    }
    setIsEditing(false);
  }

  function handleKeyDown(event) {
    if (event.key === "Enter") {
      commitEdit();
    }
    if (event.key === "Escape") {
      setDraft(todo.text);
      setIsEditing(false);
    }
  }

  return (
    <li className={`todo-item${todo.done ? " todo-item--done" : ""}`}>
      <span className="todo-item__number">
        No. {String(index + 1).padStart(3, "0")}
      </span>

      <button
        type="button"
        className="todo-item__stamp"
        onClick={() => onToggle(todo.id)}
        aria-pressed={todo.done}
        aria-label={todo.done ? "Mark as not done" : "Mark as done"}
      >
        {todo.done && <span className="todo-item__stamp-mark">✓</span>}
      </button>

      {isEditing ? (
        <input
          ref={inputRef}
          className="todo-item__edit-field"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onBlur={commitEdit}
          onKeyDown={handleKeyDown}
        />
      ) : (
        <span
          className="todo-item__text"
          onDoubleClick={() => setIsEditing(true)}
          title="Double-click to edit"
        >
          {todo.text}
        </span>
      )}

      <button
        type="button"
        className="todo-item__remove"
        onClick={() => onRemove(todo.id)}
        aria-label="Delete entry"
      >
        ×
      </button>
    </li>
  );
}

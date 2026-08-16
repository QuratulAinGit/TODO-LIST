import { useState } from "react";
import "../styles/TodoInput.css";

export default function TodoInput({ onAdd }) {
  const [value, setValue] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    onAdd(value);
    setValue("");
  }

  return (
    <form className="todo-input" onSubmit={handleSubmit}>
      <span className="todo-input__mark">+</span>
      <input
        className="todo-input__field"
        type="text"
        placeholder="Add a new entry..."
        value={value}
        onChange={(event) => setValue(event.target.value)}
        aria-label="New todo entry"
      />
      <button
        className="todo-input__submit"
        type="submit"
        disabled={!value.trim()}
      >
        Record
      </button>
    </form>
  );
}

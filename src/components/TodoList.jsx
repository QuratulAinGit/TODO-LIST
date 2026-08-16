import TodoItem from "./TodoItem.jsx";
import EmptyState from "./EmptyState.jsx";
import "../styles/TodoList.css";

export default function TodoList({ todos, filter, onToggle, onRemove, onEdit }) {
  if (todos.length === 0) {
    return <EmptyState filter={filter} />;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo, index) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          index={index}
          onToggle={onToggle}
          onRemove={onRemove}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}

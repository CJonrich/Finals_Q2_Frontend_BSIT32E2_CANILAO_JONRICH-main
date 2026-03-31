import { useState } from "react";
import { useTodos } from "../hooks/useTodos";
import EditTodoModal from "./EditTodoModal";
import type { Todo } from "../context/TodoContext";

type Props = {
  todo: Todo;
};


export default function TodoItem({ todo }: Props) {
  const { todos, deleteTodo, toggleTodo } = useTodos();
  const [isEditing, setIsEditing] = useState(false);

  const activeTodos = todos
    .filter((t) => !t.completed)
    .sort(
      (a, b) =>
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    );

  const firstActiveId = activeTodos.length > 0 ? activeTodos[0].id : null;

  const isOldestActive = todo.id === firstActiveId;

  const canToggle = todo.completed || isOldestActive;

  const createdLabel = new Date(todo.createdAt).toLocaleString();

  return (
    <>
      <li className={`todo-card${todo.completed ? " completed" : ""}`}>
        <div className="todo-topline">
          <h3 className={`todo-title${todo.completed ? " completed" : ""}`}>
            {todo.title}
          </h3>
          <span
            className={`status-pill ${todo.completed ? "completed" : "pending"}`}
          >
            {todo.completed ? "Completed" : "Pending"}
          </span>
        </div>

        <div className="todo-meta">
          <span className="meta-chip">Created: {createdLabel}</span>
          <span className="meta-chip">
            {todo.completed ? "Ghost timer: 15s" : "Queue discipline enabled"}
          </span>
        </div>

        {!todo.completed && isOldestActive && (
          <p className="todo-message success">
            Next task in line for completion.
          </p>
        )}

        {!todo.completed && !canToggle && (
          <p className="todo-message warning">
            Complete older tasks first.
          </p>
        )}

        {todo.completed && (
          <p className="todo-message info">
            This task will vanish 15 seconds after completion.
          </p>
        )}

        <div className="button-row">
          <button
            onClick={() => toggleTodo(todo)}
            disabled={!canToggle}
            className="btn btn-success"
          >
            {todo.completed ? "Undo" : "Complete"}
          </button>

          <button
            onClick={() => setIsEditing(true)}
            disabled={todo.completed}
            className="btn btn-warning"
          >
            Edit
          </button>

          <button
            onClick={() => deleteTodo(todo.id)}
            className="btn btn-danger"
          >
            Delete
          </button>
        </div>
      </li>

      {isEditing && (
        <EditTodoModal todo={todo} onClose={() => setIsEditing(false)} />
      )}
    </>
  );
}

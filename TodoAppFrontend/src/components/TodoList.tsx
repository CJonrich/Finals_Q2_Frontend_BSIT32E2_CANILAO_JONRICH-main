import { useTodos } from "../hooks/useTodos";
import TodoItem from "./TodoItem";

export default function TodoList() {
  const { todos } = useTodos();

  
  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <strong>Your queue is clear.</strong>
        <p>Add a task above to start building momentum.</p>
      </div>
    );
  }

  return (
    <ul className="queue-list">
      {todos.map((t) => (
        <TodoItem key={t.id} todo={t} />
      ))}
    </ul>
  );
}

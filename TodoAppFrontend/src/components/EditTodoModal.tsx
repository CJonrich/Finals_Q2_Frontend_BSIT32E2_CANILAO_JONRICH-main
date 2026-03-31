import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTodos } from "../hooks/useTodos";
import type { Todo } from "../context/TodoContext";

type Props = {
  todo: Todo;
  onClose: () => void;
};


export default function EditTodoModal({ todo, onClose }: Props) {
  const [title, setTitle] = useState(todo.title);
  const [isMining, setIsMining] = useState(false);
  const { updateTodo } = useTodos();
  const navigate = useNavigate();

  const handleSave = async () => {
    if (isMining) return;

    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    setIsMining(true);
    try {
      const success = await updateTodo(todo.id, trimmedTitle);

      if (success) {
        onClose();
        navigate("/");
      }
    } finally {
      setIsMining(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <p className="section-kicker">Refine Task</p>
        <h2 className="section-title">Edit Todo</h2>
        <p className="section-copy">
          Update the title, then save your changes when the wording feels right.
        </p>

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={isMining}
          className="text-input"
        />

        {isMining && (
          <p className="form-info">Mining proof of work...</p>
        )}

        <div className="button-row">
          <button
            onClick={handleSave}
            disabled={isMining}
            className="btn btn-primary"
          >
            {isMining ? "Mining..." : "Save"}
          </button>

          <button
            onClick={onClose}
            disabled={isMining}
            className="btn btn-neutral"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

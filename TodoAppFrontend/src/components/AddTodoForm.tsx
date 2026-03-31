import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useTodos } from "../hooks/useTodos";
import { useTheme } from "../context/ThemeContext";

type FormValues = {
  title: string;
};


type Props = {
  maxReached: boolean;
};

export default function AddTodoForm({ maxReached }: Props) {
  const { addTodo } = useTodos();
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [isMining, setIsMining] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>();

  const onSubmit = async (data: FormValues) => {
    if (maxReached || isMining) return;

    const trimmedTitle = data.title.trim();
    if (!trimmedTitle) return;

    setIsMining(true);
    try {
      const success = await addTodo(trimmedTitle);

      if (success) {
        reset();
        navigate("/");
      }
    } finally {
      setIsMining(false);
    }
  };

  return (
    <section className="glass-card">
      <div className="card-body">
        <p className="section-kicker">
          {theme === "dark" ? "Night Shift" : theme === "ocean" ? "Tide Sync" : "Quick Add"}
        </p>
        <div className="form-note-row">
          <div>
            <h2 className="section-title">Create a fresh mission</h2>
            <p className="section-copy">
              Queue up one strong next step. You can keep up to 5 active tasks at a time.
            </p>
          </div>
          <div className="queue-badge">Active cap: 5</div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="add-form">
          <div>
            <label htmlFor="title" className="field-label">
              Task Title
            </label>

            <input
              id="title"
              type="text"
              placeholder="What needs your attention next?"
              disabled={maxReached || isMining}
              {...register("title", {
                required: "Title is required",
                validate: (value) =>
                  value.trim().length > 0 || "Title cannot be empty",
              })}
              className="text-input"
            />

            {errors.title && (
              <p className="form-error">{errors.title.message}</p>
            )}
          </div>

          {!maxReached && !isMining && (
            <p className="form-helper">
              Short, clear titles work best for your focus-flow queue.
            </p>
          )}

          {maxReached && (
            <p className="form-warning">
              Add is disabled because you already have 5 active tasks.
            </p>
          )}

          {isMining && (
            <p className="form-info">Mining proof of work...</p>
          )}

          <div className="button-row">
            <button
              type="submit"
              disabled={maxReached || isMining}
              className="btn btn-primary"
            >
              {isMining ? "Mining..." : "Add Todo"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

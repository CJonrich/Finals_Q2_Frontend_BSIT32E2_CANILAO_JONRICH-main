import AddTodoForm from "../components/AddTodoForm";
import TodoList from "../components/TodoList";
import { useTheme } from "../context/ThemeContext";
import { useTodos } from "../hooks/useTodos";

export default function TodoPage() {
  const { theme } = useTheme();
  const { todos, isChainValid } = useTodos();

  const activeTodos = todos.filter((t) => !t.completed);
  const completedTodos = todos.filter((t) => t.completed);
  const maxReached = activeTodos.length >= 5;
  const completionRate =
    todos.length === 0 ? 0 : Math.round((completedTodos.length / todos.length) * 100);
  const modeLabel =
    theme === "dark" ? "Night mode" : theme === "ocean" ? "Ocean mode" : "Light mode";

  return (
    <main className="app-container todo-page">
      {!isChainValid && (
        <div className="danger-banner">
          REDACTED / TAMPERED
        </div>
      )}

      <section className="hero-panel">
        <div className="hero-grid">
          <div>
            <p className="eyebrow">Todo Control Deck</p>
            <h1 className="hero-title">
              Make your task flow feel <span>faster</span>.
            </h1>
            <p className="hero-copy">
              Manage your tasks with backend synchronization, focus-flow rules,
              tamper detection, and proof-of-work validation.
            </p>
            <div className="hero-actions">
              <div className="hero-chip">{modeLabel}</div>
              <div className="hero-chip">Completion rate: {completionRate}%</div>
              <div className="hero-chip">
                Queue health: {isChainValid ? "Verified" : "Check integrity"}
              </div>
            </div>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <p className="stat-label">Active</p>
              <h2 className="stat-value">{activeTodos.length}</h2>
            </div>

            <div className="stat-card">
              <p className="stat-label">Completed</p>
              <h2 className="stat-value">{completedTodos.length}</h2>
            </div>

            <div className="stat-card">
              <p className="stat-label">Limit</p>
              <h2 className="stat-value">5</h2>
            </div>

            <div className="stat-card">
              <p className="stat-label">Chain</p>
              <h2 className={`stat-value ${isChainValid ? "success" : "danger"}`}>
                {isChainValid ? "Valid" : "Tampered"}
              </h2>
            </div>
          </div>
        </div>
      </section>

      {maxReached && (
        <div className="limit-banner">
          Maximum of 5 active tasks reached. Complete a task first before adding
          another.
        </div>
      )}

      <section className="content-grid">
        <div className="stack">
          <div className="glass-card">
            <div className="card-body">
              <p className="section-kicker">Mission Rules</p>
              <h2 className="section-title">How this queue stays disciplined</h2>
              <p className="section-copy">
                The app blends regular task management with a few deliberate guardrails,
                so the interface stays calm even when your day is busy.
              </p>

              <div className="rule-list">
                <div className="rule-item">
                  <strong>Focus-flow ordering</strong>
                  <p>
                    Tasks must be completed in creation order. Older pending tasks
                    stay first in line.
                  </p>
                </div>

                <div className="rule-item">
                  <strong>Ghosting timer</strong>
                  <p>
                    Completed tasks vanish after 15 seconds unless they are undone
                    before the countdown ends.
                  </p>
                </div>

                <div className="rule-item">
                  <strong>Capacity control</strong>
                  <p>
                    You can only keep five active tasks at once, which keeps the
                    board lean and actionable.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <AddTodoForm maxReached={maxReached} />
        </div>

        <section className="glass-card">
          <div className="card-body">
            <div className="queue-header">
              <div>
                <p className="section-kicker">Live Queue</p>
                <h2 className="section-title">Task runway</h2>
                <p className="section-copy">
                  View, complete, edit, and manage your current tasks.
                </p>
              </div>

              <div className="queue-badge">Total tasks: {todos.length}</div>
            </div>

            <TodoList />
          </div>
        </section>
      </section>
    </main>
  );
}

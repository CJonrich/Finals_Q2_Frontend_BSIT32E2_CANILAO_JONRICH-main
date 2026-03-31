import { useTheme } from "../context/ThemeContext";

export default function AboutPage() {
  const { theme } = useTheme();

  return (
    <main className="app-container about-page">
      <div className="about-grid">
        <section className="hero-panel">
          <p className="eyebrow">
            {theme === "dark" ? "After Hours" : theme === "ocean" ? "Deep Dive" : "Project Brief"}
          </p>
          <h1 className="hero-title">
            A todo app with a little more <span>edge</span>.
          </h1>
          <p className="hero-copy">
            This project combines React Router, Context API, react-hook-form,
            immutable state updates, and a .NET backend API to create a task
            manager with validation, proof-of-work, and queue discipline.
          </p>
        </section>

        <section className="content-grid">
          <div className="glass-card">
            <div className="card-body">
              <p className="section-kicker">Frontend Stack</p>
              <h2 className="section-title">Built for a cleaner workflow</h2>
              <p className="section-copy">
                The interface is designed around readable task cards, fast action
                buttons, and theme-aware surfaces that adapt across light, dark,
                and ocean modes.
              </p>
            </div>
          </div>

          <div className="glass-card">
            <div className="card-body">
              <p className="section-kicker">Behavior Layer</p>
              <h2 className="section-title">More than a simple checklist</h2>
              <p className="section-copy">
                Focus-flow ordering, tamper detection, and timed ghost deletion
                give the app a distinctive structure beyond standard CRUD todos.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

import { NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const { theme, setTheme } = useTheme();

  
  return (
    <nav className="topbar">
      <div className="app-container topbar-inner">
        <div className="brand">
          <div className="brand-mark">TM</div>
          <div className="brand-copy">
            <p className="brand-title">Todo Manager</p>
            <p className="brand-subtitle">Focus flow with a sharper interface</p>
          </div>
        </div>

        <div className="nav-cluster">
          <div className="nav-links">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `nav-pill${isActive ? " active" : ""}`
              }
            >
              Todos
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `nav-pill${isActive ? " active" : ""}`
              }
            >
              About
            </NavLink>
          </div>

          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value as "light" | "dark" | "ocean")}
            className="theme-select"
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
            <option value="ocean">Ocean</option>
          </select>
        </div>
      </div>
    </nav>
  );
}

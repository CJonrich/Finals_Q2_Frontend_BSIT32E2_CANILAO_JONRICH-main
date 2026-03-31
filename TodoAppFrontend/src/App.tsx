import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import TodoPage from "./pages/TodoPage";
import AboutPage from "./pages/AboutPage";
import "./App.css";

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <Routes>
        <Route path="/" element={<TodoPage />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>
    </div>
  );
}

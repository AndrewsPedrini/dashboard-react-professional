import { useState } from "react";
import { Routes, Route, NavLink } from "react-router-dom";
import "./App.css";
import Overview from "./pages/Overview";
import Tasks from "./pages/Tasks";
import Projects from "./pages/Projects";
import Settings from "./pages/Settings";

function App() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () =>
    setTheme((prev) => (prev === "light" ? "dark" : "light"));

  return (
    <div className={`app app--${theme}`}>
      <aside className="sidebar">
        <div className="sidebar__logo">
          <span className="sidebar__logo-dot" />
          <span>Andrews Dashboard</span>
        </div>

        <nav className="sidebar__nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              "sidebar__nav-item " +
              (isActive ? "sidebar__nav-item--active" : "")
            }
          >
            Visão geral
          </NavLink>

          <NavLink
            to="/tasks"
            className={({ isActive }) =>
              "sidebar__nav-item " +
              (isActive ? "sidebar__nav-item--active" : "")
            }
          >
            Tarefas
          </NavLink>

          <NavLink
            to="/projects"
            className={({ isActive }) =>
              "sidebar__nav-item " +
              (isActive ? "sidebar__nav-item--active" : "")
            }
          >
            Projetos
          </NavLink>

          <NavLink
            to="/settings"
            className={({ isActive }) =>
              "sidebar__nav-item " +
              (isActive ? "sidebar__nav-item--active" : "")
            }
          >
            Configurações
          </NavLink>
        </nav>

        <div className="sidebar__footer">
          <p>Portfólio • Front-End</p>
          <span>React • HTML • CSS • JS</span>
        </div>
      </aside>

      <main className="main">
        <Header theme={theme} onToggleTheme={toggleTheme} />

        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </main>
    </div>
  );
}

function Header({ theme, onToggleTheme }) {
  return (
    <header className="header">
      <div>
        <h1>Visão geral</h1>
        <p className="header__subtitle">
          Dashboard profissional feito em React para o seu portfólio.
        </p>
      </div>

      <div className="header__right">
        <button className="theme-toggle" onClick={onToggleTheme}>
          {theme === "light" ? "🌙 Modo escuro" : "☀️ Modo claro"}
        </button>

        <div className="user-pill">
          <div className="user-pill__avatar">A</div>
          <div className="user-pill__info">
            <span className="user-pill__name">Andrews Pedrini</span>
            <span className="user-pill__role">Front-End em formação</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default App;

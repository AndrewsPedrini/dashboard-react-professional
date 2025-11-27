import { useState } from "react";
import "./App.css";

const statsMock = [
  { id: 1, label: "Tarefas concluídas", value: 32, diff: "+12 hoje" },
  { id: 2, label: "Tarefas pendentes", value: 8, diff: "-3 hoje" },
  { id: 3, label: "Projetos ativos", value: 4, diff: "em andamento" },
  { id: 4, label: "Foco (pomodoros)", value: 18, diff: "+5 esta semana" },
];

const weeklyMock = [
  { day: "Seg", value: 5 },
  { day: "Ter", value: 7 },
  { day: "Qua", value: 4 },
  { day: "Qui", value: 6 },
  { day: "Sex", value: 3 },
  { day: "Sáb", value: 2 },
  { day: "Dom", value: 1 },
];

const tasksMock = [
  { id: 1, title: "Implementar filtro por status", status: "Em andamento" },
  { id: 2, title: "Refatorar componentes de formulário", status: "Concluída" },
  { id: 3, title: "Criar documentação no README", status: "Em andamento" },
  { id: 4, title: "Publicar projeto no GitHub Pages", status: "Pendente" },
];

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
          <button className="sidebar__nav-item sidebar__nav-item--active">
            Visão geral
          </button>
          <button className="sidebar__nav-item">Tarefas</button>
          <button className="sidebar__nav-item">Projetos</button>
          <button className="sidebar__nav-item">Configurações</button>
        </nav>

        <div className="sidebar__footer">
          <p>Portfólio • Front-End</p>
          <span>React • HTML • CSS • JS</span>
        </div>
      </aside>

      <main className="main">
        <Header theme={theme} onToggleTheme={toggleTheme} />

        <section className="stats-grid">
          {statsMock.map((stat) => (
            <StatCard key={stat.id} {...stat} />
          ))}
        </section>

        <section className="main-grid">
          <section className="card chart-card">
            <h2>Produtividade da semana</h2>
            <p className="card__subtitle">
              Número de tarefas concluídas por dia
            </p>
            <BarChart data={weeklyMock} />
          </section>

          <section className="card tasks-card">
            <h2>Últimas tarefas</h2>
            <p className="card__subtitle">
              Exemplo de lista que você pode integrar com uma API no futuro.
            </p>
            <TasksList tasks={tasksMock} />
          </section>
        </section>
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

function StatCard({ label, value, diff }) {
  return (
    <article className="card stat-card">
      <p className="stat-card__label">{label}</p>
      <div className="stat-card__row">
        <span className="stat-card__value">{value}</span>
        <span className="stat-card__diff">{diff}</span>
      </div>
    </article>
  );
}

function BarChart({ data }) {
  const maxValue = Math.max(...data.map((d) => d.value)) || 1;

  return (
    <div className="chart">
      {data.map((item) => {
        const height = (item.value / maxValue) * 100;
        return (
          <div key={item.day} className="chart__column">
            <div className="chart__bar-wrapper">
              <div
                className="chart__bar"
                style={{ height: `${height}%` }}
                title={`${item.day}: ${item.value} tarefas`}
              />
            </div>
            <span className="chart__label">{item.day}</span>
          </div>
        );
      })}
    </div>
  );
}

function TasksList({ tasks }) {
  return (
    <ul className="tasks-list">
      {tasks.map((task) => (
        <li key={task.id} className="tasks-list__item">
          <div>
            <p className="tasks-list__title">{task.title}</p>
            <span className={`badge badge--${statusToColor(task.status)}`}>
              {task.status}
            </span>
          </div>
          <button className="tasks-list__button">Ver detalhes</button>
        </li>
      ))}
    </ul>
  );
}

function statusToColor(status) {
  if (status === "Concluída") return "success";
  if (status === "Em andamento") return "warning";
  return "neutral";
}

export default App;

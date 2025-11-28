import StatCard from "../shared/StatCard";
import BarChart from "../shared/BarChart";
import TasksList from "../shared/TasksList";
import { statsMock, weeklyMock, tasksMock } from "../shared/mockData";

function Overview() {
  return (
    <>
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
    </>
  );
}

export default Overview;

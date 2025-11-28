// src/pages/Tasks.jsx
import { useEffect, useState } from "react";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../services/tasksApi";
import TasksList from "../shared/TasksList";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("Pendente");
  const [editingId, setEditingId] = useState(null);

  async function loadTasks() {
    try {
      setLoading(true);
      setError("");
      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      console.error(err);
      setError("Não foi possível carregar as tarefas.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    try {
      setSaving(true);
      setError("");

      if (editingId) {
        await updateTask(editingId, { title: trimmed, status });
      } else {
        await createTask({ title: trimmed, status });
      }

      setTitle("");
      setStatus("Pendente");
      setEditingId(null);
      await loadTasks();
    } catch (err) {
      console.error(err);
      setError("Erro ao salvar tarefa.");
    } finally {
      setSaving(false);
    }
  }

  function handleEdit(task) {
    setEditingId(task.id);
    setTitle(task.title);
    setStatus(task.status);
  }

  async function handleDelete(id) {
    if (!window.confirm("Tem certeza que deseja excluir esta tarefa?")) return;

    try {
      setSaving(true);
      setError("");
      await deleteTask(id);
      await loadTasks();
    } catch (err) {
      console.error(err);
      setError("Erro ao excluir tarefa.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="card">
      <h2>Tarefas</h2>
      <p className="card__subtitle">
        Exemplo de tela com CRUD simples usando uma API simulada (localStorage).
      </p>

      <form className="tasks-form" onSubmit={handleSubmit}>
        <div className="tasks-form__row">
          <input
            type="text"
            placeholder="Descrição da tarefa"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="tasks-form__select"
          >
            <option value="Pendente">Pendente</option>
            <option value="Em andamento">Em andamento</option>
            <option value="Concluída">Concluída</option>
          </select>

          <button type="submit" disabled={saving}>
            {editingId ? "Salvar edição" : "Adicionar"}
          </button>
        </div>

        {editingId && (
          <button
            type="button"
            className="tasks-form__cancel"
            onClick={() => {
              setEditingId(null);
              setTitle("");
              setStatus("Pendente");
            }}
          >
            Cancelar edição
          </button>
        )}
      </form>

      {error && <p className="tasks-error">{error}</p>}

      {loading ? (
        <p className="tasks-loading">Carregando tarefas...</p>
      ) : tasks.length === 0 ? (
        <p className="tasks-empty">Nenhuma tarefa encontrada.</p>
      ) : (
        <div className="tasks-list-wrapper">
          <TasksList
            tasks={tasks}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>
      )}
    </section>
  );
}

export default Tasks;

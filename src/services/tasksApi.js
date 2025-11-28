// src/services/tasksApi.js
const STORAGE_KEY = "dashboard_tasks_v1";

function loadFromStorage() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch (e) {
    console.error("Erro ao ler tasks do localStorage", e);
    return null;
  }
}

function saveToStorage(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function getInitialTasks() {
  // tarefas iniciais (primeira vez que abre)
  return [
    { id: 1, title: "Implementar filtro por status", status: "Em andamento" },
    {
      id: 2,
      title: "Refatorar componentes de formulário",
      status: "Concluída",
    },
    { id: 3, title: "Criar documentação no README", status: "Em andamento" },
    {
      id: 4,
      title: "Publicar projeto no GitHub Pages",
      status: "Pendente",
    },
  ];
}

// Simula chamada de API com pequeno atraso
function delay(ms = 400) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getTasks() {
  await delay();
  let tasks = loadFromStorage();
  if (!tasks) {
    tasks = getInitialTasks();
    saveToStorage(tasks);
  }
  return tasks;
}

export async function createTask({ title, status }) {
  await delay();
  const tasks = (loadFromStorage() || getInitialTasks()).slice();

  const newTask = {
    id: Date.now(),
    title: title.trim(),
    status,
  };

  tasks.push(newTask);
  saveToStorage(tasks);
  return newTask;
}

export async function updateTask(id, { title, status }) {
  await delay();
  let tasks = loadFromStorage() || getInitialTasks();

  tasks = tasks.map((t) =>
    t.id === id ? { ...t, title: title.trim(), status } : t
  );

  saveToStorage(tasks);
  return tasks.find((t) => t.id === id);
}

export async function deleteTask(id) {
  await delay();
  let tasks = loadFromStorage() || getInitialTasks();

  tasks = tasks.filter((t) => t.id !== id);
  saveToStorage(tasks);
  return true;
}

// src/shared/TasksList.jsx
function TasksList({ tasks, onEdit, onDelete }) {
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

          <div className="tasks-list__actions">
            {onEdit && (
              <button
                type="button"
                className="tasks-list__button"
                onClick={() => onEdit(task)}
              >
                Editar
              </button>
            )}

            {onDelete && (
              <button
                type="button"
                className="tasks-list__button tasks-list__button--danger"
                onClick={() => onDelete(task.id)}
              >
                Excluir
              </button>
            )}
          </div>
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

export default TasksList;

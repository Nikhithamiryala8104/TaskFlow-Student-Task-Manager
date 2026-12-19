import { Link } from "react-router-dom";

const statusClass = (status) => status.toLowerCase().replaceAll(" ", "-");

export default function TaskCard({ task, onStatusChange, onDelete }) {
  const overdue =
    task.status !== "Completed" && new Date(task.dueDate).getTime() < Date.now();

  return (
    <article className="task-card">
      <div className="task-card-heading">
        <div>
          <span className={`priority priority-${task.priority.toLowerCase()}`}>
            {task.priority}
          </span>
          <Link to={`/tasks/${task._id}`}><h3>{task.title}</h3></Link>
        </div>
        {overdue && <span className="overdue-label">Overdue</span>}
      </div>
      <p className="subject">{task.subject}</p>
      {task.description && <p className="task-description">{task.description}</p>}
      <div className="task-meta">
        <span>Due {new Date(task.dueDate).toLocaleDateString()}</span>
        <select
          className={`status-select ${statusClass(task.status)}`}
          value={task.status}
          onChange={(event) => onStatusChange(task._id, event.target.value)}
          aria-label={`Status for ${task.title}`}
        >
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>
      </div>
      <div className="task-actions">
        <Link className="text-button" to={`/tasks/${task._id}/edit`}>Edit</Link>
        <button
          className="text-button danger"
          type="button"
          onClick={() => onDelete(task)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

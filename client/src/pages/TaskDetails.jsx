import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../api";

export default function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get(`/tasks/${id}`)
      .then(({ data }) => setTask(data.data.task))
      .catch((requestError) => setError(requestError.response?.data?.message || "Task unavailable."));
  }, [id]);

  const deleteTask = async () => {
    if (!window.confirm(`Delete "${task.title}"?`)) return;
    await api.delete(`/tasks/${id}`);
    navigate("/tasks");
  };

  if (error) return <div className="page page-state error-state">{error}</div>;
  if (!task) return <div className="page page-state">Loading task...</div>;

  return (
    <div className="page narrow-page">
      <div className="page-heading">
        <div><small>Task details</small><h1>{task.title}</h1></div>
        <Link className="secondary-button" to={`/tasks/${id}/edit`}>Edit</Link>
      </div>
      <section className="detail-panel">
        <div className="detail-badges">
          <span className={`priority priority-${task.priority.toLowerCase()}`}>{task.priority}</span>
          <span className="subject-badge">{task.status}</span>
        </div>
        <dl>
          <div><dt>Subject</dt><dd>{task.subject}</dd></div>
          <div><dt>Due date</dt><dd>{new Date(task.dueDate).toLocaleDateString()}</dd></div>
          <div><dt>Created</dt><dd>{new Date(task.createdAt).toLocaleString()}</dd></div>
          <div><dt>Last updated</dt><dd>{new Date(task.updatedAt).toLocaleString()}</dd></div>
        </dl>
        <h2>Description</h2>
        <p>{task.description || "No description provided."}</p>
        <button className="delete-button" type="button" onClick={deleteTask}>Delete Task</button>
      </section>
    </div>
  );
}

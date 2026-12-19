import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/dashboard/stats")
      .then(({ data }) => setStats(data.data))
      .catch((requestError) =>
        setError(requestError.response?.data?.message || "Unable to load dashboard.")
      );
  }, []);

  if (error) return <div className="page-state error-state">{error}</div>;
  if (!stats) return <div className="page-state">Loading dashboard...</div>;

  const cards = [
    ["Total", stats.summary.total, "all"],
    ["Pending", stats.summary.pending, "pending"],
    ["In Progress", stats.summary.inProgress, "progress"],
    ["Completed", stats.summary.completed, "completed"],
    ["Overdue", stats.summary.overdue, "overdue"],
  ];

  return (
    <div className="page">
      <div className="page-heading">
        <div><small>Overview</small><h1>Dashboard</h1></div>
        <Link className="primary-button" to="/tasks/new">+ Add Task</Link>
      </div>
      <section className="summary-grid">
        {cards.map(([label, value, kind]) => (
          <article className={`summary-card ${kind}`} key={label}>
            <small>{label}</small><strong>{value}</strong>
          </article>
        ))}
      </section>
      <section className="progress-panel">
        <div>
          <small>Completion progress</small>
          <strong>{stats.summary.completionPercentage}%</strong>
        </div>
        <div className="progress-track">
          <span style={{ width: `${stats.summary.completionPercentage}%` }} />
        </div>
      </section>
      <div className="dashboard-columns">
        <section className="panel">
          <h2>Upcoming deadlines</h2>
          {stats.upcoming.length ? stats.upcoming.map((task) => (
            <Link className="list-row" to={`/tasks/${task._id}`} key={task._id}>
              <span><strong>{task.title}</strong><small>{task.subject}</small></span>
              <time>{new Date(task.dueDate).toLocaleDateString()}</time>
            </Link>
          )) : <p className="empty-text">No upcoming deadlines this week.</p>}
        </section>
        <section className="panel">
          <h2>Recent tasks</h2>
          {stats.recent.length ? stats.recent.map((task) => (
            <Link className="list-row" to={`/tasks/${task._id}`} key={task._id}>
              <span><strong>{task.title}</strong><small>{task.status}</small></span>
              <time>{new Date(task.createdAt).toLocaleDateString()}</time>
            </Link>
          )) : <p className="empty-text">No tasks created yet.</p>}
        </section>
      </div>
    </div>
  );
}

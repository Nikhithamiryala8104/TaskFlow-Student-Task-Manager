import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import TaskCard from "../components/TaskCard";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({
    search: "", status: "", priority: "", subject: "", sort: "createdDesc", overdue: false,
  });

  const loadTasks = async () => {
    setLoading(true);
    setError("");
    try {
      const params = {};
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params[key] = value;
      });
      const { data } = await api.get("/tasks", { params });
      setTasks(data.data.tasks);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to load tasks.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadTasks(); }, []);

  const updateFilter = (event) =>
    setFilters((current) => ({
      ...current,
      [event.target.name]:
        event.target.type === "checkbox" ? event.target.checked : event.target.value,
    }));

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/tasks/${id}/status`, { status });
      loadTasks();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to update status.");
    }
  };

  const deleteTask = async (task) => {
    if (!window.confirm(`Delete "${task.title}"?`)) return;
    try {
      await api.delete(`/tasks/${task._id}`);
      setTasks((current) => current.filter((item) => item._id !== task._id));
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to delete task.");
    }
  };

  return (
    <div className="page">
      <div className="page-heading">
        <div><small>Manage</small><h1>My Tasks</h1></div>
        <Link className="primary-button" to="/tasks/new">+ Add Task</Link>
      </div>
      <form className="filter-bar" onSubmit={(event) => { event.preventDefault(); loadTasks(); }}>
        <input name="search" value={filters.search} onChange={updateFilter} placeholder="Search title..." />
        <select name="status" value={filters.status} onChange={updateFilter}>
          <option value="">All statuses</option><option>Pending</option><option>In Progress</option><option>Completed</option>
        </select>
        <select name="priority" value={filters.priority} onChange={updateFilter}>
          <option value="">All priorities</option><option>Low</option><option>Medium</option><option>High</option>
        </select>
        <input name="subject" value={filters.subject} onChange={updateFilter} placeholder="Subject" />
        <select name="sort" value={filters.sort} onChange={updateFilter}>
          <option value="createdDesc">Newest first</option>
          <option value="createdAsc">Oldest first</option>
          <option value="dueDateAsc">Due date ascending</option>
          <option value="dueDateDesc">Due date descending</option>
        </select>
        <label className="checkbox"><input type="checkbox" name="overdue" checked={filters.overdue} onChange={updateFilter} /> Overdue</label>
        <button className="secondary-button" type="submit">Apply</button>
      </form>
      {error && <div className="inline-alert error-state">{error}</div>}
      {loading ? <div className="page-state">Loading tasks...</div> : tasks.length ? (
        <div className="task-grid">
          {tasks.map((task) => (
            <TaskCard key={task._id} task={task} onStatusChange={updateStatus} onDelete={deleteTask} />
          ))}
        </div>
      ) : <div className="page-state"><h2>No tasks found</h2><p>Create a task or adjust your filters.</p></div>}
    </div>
  );
}

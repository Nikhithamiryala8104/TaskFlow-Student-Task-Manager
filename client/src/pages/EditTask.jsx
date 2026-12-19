import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api";
import TaskForm from "../components/TaskForm";

export default function EditTask() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get(`/tasks/${id}`)
      .then(({ data }) => setTask(data.data.task))
      .catch((requestError) => setError(requestError.response?.data?.message || "Task unavailable."));
  }, [id]);

  const submit = async (values) => {
    setSubmitting(true);
    setError("");
    try {
      await api.put(`/tasks/${id}`, values);
      navigate(`/tasks/${id}`);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to update task.");
    } finally {
      setSubmitting(false);
    }
  };

  if (error) return <div className="page page-state error-state">{error}</div>;
  if (!task) return <div className="page page-state">Loading task...</div>;

  return (
    <div className="page narrow-page">
      <div className="page-heading"><div><small>Edit</small><h1>{task.title}</h1></div></div>
      <section className="form-panel"><TaskForm initialTask={task} onSubmit={submit} submitting={submitting} /></section>
    </div>
  );
}

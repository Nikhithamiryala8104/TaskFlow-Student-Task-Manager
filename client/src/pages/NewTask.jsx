import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import TaskForm from "../components/TaskForm";

export default function NewTask() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const submit = async (values) => {
    setSubmitting(true);
    setError("");
    try {
      await api.post("/tasks", values);
      navigate("/tasks");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to create task.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page narrow-page">
      <div className="page-heading"><div><small>Create</small><h1>New Task</h1></div></div>
      {error && <div className="inline-alert error-state">{error}</div>}
      <section className="form-panel"><TaskForm onSubmit={submit} submitting={submitting} /></section>
    </div>
  );
}

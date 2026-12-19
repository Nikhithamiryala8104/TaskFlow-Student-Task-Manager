import { useState } from "react";

const emptyTask = {
  title: "",
  description: "",
  subject: "",
  priority: "Medium",
  status: "Pending",
  dueDate: "",
};

export default function TaskForm({ initialTask, onSubmit, submitting }) {
  const [values, setValues] = useState(() => ({
    ...emptyTask,
    ...(initialTask
      ? {
          ...initialTask,
          dueDate: initialTask.dueDate
            ? new Date(initialTask.dueDate).toISOString().slice(0, 10)
            : "",
        }
      : {}),
  }));
  const [errors, setErrors] = useState({});

  const update = (event) =>
    setValues((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));

  const validate = () => {
    const nextErrors = {};
    if (values.title.trim().length < 2) nextErrors.title = "Enter a task title.";
    if (!values.subject.trim()) nextErrors.subject = "Enter a subject or category.";
    if (!values.dueDate) nextErrors.dueDate = "Choose a due date.";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const submit = (event) => {
    event.preventDefault();
    if (!validate()) return;
    onSubmit(values);
  };

  return (
    <form className="task-form" onSubmit={submit}>
      <label>
        Task title
        <input name="title" value={values.title} onChange={update} maxLength={120} />
        {errors.title && <span className="field-error">{errors.title}</span>}
      </label>
      <label>
        Subject / category
        <input name="subject" value={values.subject} onChange={update} maxLength={80} />
        {errors.subject && <span className="field-error">{errors.subject}</span>}
      </label>
      <label className="full-width">
        Description
        <textarea name="description" value={values.description} onChange={update} rows={5} />
      </label>
      <label>
        Priority
        <select name="priority" value={values.priority} onChange={update}>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
      </label>
      <label>
        Status
        <select name="status" value={values.status} onChange={update}>
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>
      </label>
      <label>
        Due date
        <input name="dueDate" type="date" value={values.dueDate} onChange={update} />
        {errors.dueDate && <span className="field-error">{errors.dueDate}</span>}
      </label>
      <button className="primary-button full-width" type="submit" disabled={submitting}>
        {submitting ? "Saving..." : "Save Task"}
      </button>
    </form>
  );
}

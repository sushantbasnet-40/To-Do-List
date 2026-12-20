
import { useState } from "react";
import api from "../services/api";
import Notification from "./Notification";

function TaskForm({ onTaskCreated }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/tasks", {
        title,
        description,
        dueDate: dueDate || null
      });

      onTaskCreated(response.data);

      setTitle("");
      setDescription("");
      setDueDate("");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to create task."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h3>Create New Task</h3>

      <Notification
        message={error}
        type="error"
        onClose={() => setError("")}
      />

      <input
        type="text"
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        maxLength={100}
        required
      />

      <textarea
        placeholder="Task description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows={3}
      />

      <label>Due Date</label>

      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />

      <button type="submit" disabled={loading}>
        {loading ? "Creating..." : "Add Task"}
      </button>
    </form>
  );
}

export default TaskForm;

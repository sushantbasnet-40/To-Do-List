
import { useState } from "react";
import api from "../services/api";

function TaskItem({ task, onTaskUpdated, onTaskDeleted }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await api.patch(`/tasks/${task._id}`, {
        title,
        description
      });

      onTaskUpdated(response.data);
      setEditing(false);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update task.");
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.patch(`/tasks/${task._id}`, {
        isCompleted: !task.isCompleted
      });

      onTaskUpdated(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update status.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm("Are you sure you want to delete this task?");

    if (!confirmed) return;

    setLoading(true);
    setError("");

    try {
      await api.delete(`/tasks/${task._id}`);
      onTaskDeleted(task._id);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete task.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="task-card">
      {editing ? (
        <form onSubmit={handleUpdate}>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={100}
            required
          />

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Saving..." : "Save Changes"}
          </button>

          <button
            type="button"
            onClick={() => setEditing(false)}
            disabled={loading}
          >
            Cancel
          </button>
        </form>
      ) : (
        <>
          <h3>{task.title}</h3>
          <p>{task.description}</p>

          <span>
            {task.isCompleted ? "Completed" : "Pending"}
          </span>

          {task.dueDate && (
            <p>
              Due Date: {new Date(task.dueDate).toLocaleDateString()}
            </p>
          )}

          <div className="task-actions">
            <button onClick={() => setEditing(true)} disabled={loading}>
              Edit
            </button>

            <button onClick={handleToggle} disabled={loading}>
              {task.isCompleted ? "Mark Pending" : "Mark Completed"}
            </button>

            <button onClick={handleDelete} disabled={loading}>
              Delete
            </button>
          </div>
        </>
      )}

      {error && <p className="error-message">{error}</p>}
    </div>
  );
}

export default TaskItem;

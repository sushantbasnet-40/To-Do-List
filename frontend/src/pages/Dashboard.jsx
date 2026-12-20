
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import TaskForm from "../components/TaskForm";
import TaskItem from "../components/TaskItem";
import LoadingSkeleton from "../components/LoadingSkeleton";
import Notification from "../components/Notification";

function Dashboard() {
  const { user, logout } = useAuth();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/tasks");
      setTasks(response.data);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load tasks."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleTaskCreated = (newTask) => {
    setTasks((previousTasks) => [newTask, ...previousTasks]);
  };

  const handleTaskUpdated = (updatedTask) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task._id === updatedTask._id ? updatedTask : task
      )
    );
  };

  const handleTaskDeleted = (deletedId) => {
    setTasks((previousTasks) =>
      previousTasks.filter((task) => task._id !== deletedId)
    );
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Welcome, {user?.name}!</h2>
        <button onClick={logout}>Logout</button>
      </div>

      <h1>My To-Do Dashboard</h1>

      <Notification
        message={error}
        type="error"
        onClose={() => setError("")}
      />

      <TaskForm onTaskCreated={handleTaskCreated} />

      <h2>My Tasks</h2>

      {loading && <LoadingSkeleton />}

      {!loading && !error && tasks.length === 0 && (
        <p>No tasks found. Create your first task!</p>
      )}

      {!loading && !error && tasks.length > 0 && (
        <div className="task-list">
          {tasks.map((task) => (
            <TaskItem
              key={task._id}
              task={task}
              onTaskUpdated={handleTaskUpdated}
              onTaskDeleted={handleTaskDeleted}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;

import TaskForm from "./TaskForm";
import TaskList from "./TaskList";
import { useState, useEffect } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Dashboard({ onLogout }) {
  const [tasks, setTasks] = useState([]);
  const navigate = useNavigate();

  const loadTasks = async () => {
    const res = await api.get("/tasks");
    setTasks(res.data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    onLogout();
    navigate("/login");
  };

  return (
    <div className="container">
      <h2>My Tasks</h2>
      <button onClick={handleLogout} style={{ marginBottom: "10px" }}>Logout</button>
      <TaskForm reload={loadTasks} />
      <TaskList tasks={tasks} reload={loadTasks} />
    </div>
  );
}

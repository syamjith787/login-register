import { useState } from "react";
import api from "../services/api";

export default function TaskForm({ reload }) {
  const [title, setTitle] = useState("");

  const addTask = async () => {
    if (!title) return;
    await api.post("/tasks", { title });
    setTitle("");
    reload();
  };

  return (
    <div>
      <input placeholder="New Task" value={title} onChange={e => setTitle(e.target.value)} />
      <button onClick={addTask}>Add Task</button>
    </div>
  );
}

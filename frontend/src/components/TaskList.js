import { useState } from "react";
import api from "../services/api";

export default function TaskList({ tasks, reload }) {
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");

  const deleteTask = async (id) => {
    await api.delete(`/tasks/${id}`);
    reload();
  };

  const startEdit = (task) => {
    setEditId(task._id);
    setEditTitle(task.title);
  };

  const saveEdit = async (id) => {
    await api.put(`/tasks/${id}`, { title: editTitle });
    setEditId(null);
    reload();
  };

  const toggleComplete = async (task) => {
    await api.put(`/tasks/${task._id}`, { completed: !task.completed });
    reload();
  };

  return (
    <ul>
      {tasks.map(task => (
        <li key={task._id}>
          <input type="checkbox" checked={task.completed} onChange={() => toggleComplete(task)} />
          {editId === task._id ? (
            <>
              <input value={editTitle} onChange={e => setEditTitle(e.target.value)} />
              <button onClick={() => saveEdit(task._id)}>Save</button>
              <button onClick={() => setEditId(null)}>Cancel</button>
            </>
          ) : (
            <>
              <span style={{ textDecoration: task.completed ? "line-through" : "none" }}>{task.title}</span>
              <button onClick={() => startEdit(task)}>Edit</button>
              <button onClick={() => deleteTask(task._id)}>Delete</button>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}

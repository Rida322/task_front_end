import { useEffect, useState } from "react";
import API from "../api";
import "../styles/dashboard.css";

function Dashboard({ setPage }) {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data);
  };

  const addTask = async () => {
    await API.post("/tasks", { title });
    setTitle("");
    loadTasks();
  };
  const deleteTask = async (id) => {
  await API.delete(`/tasks/${id}`);
  loadTasks();
};


  const logout = () => {
    localStorage.removeItem("token");
    setPage("login");
  };

  return (
  <div className="dashboard-container">
    <div className="dashboard-header">
      <h2>Dashboard</h2>
      <button onClick={logout} className="dashboard-logout">Logout</button>
    </div>

    <div className="dashboard-add">
      <input
        value={title}
        placeholder="New Task"
        onChange={(e) => setTitle(e.target.value)}
      />
      <button onClick={addTask}>Add</button>
    </div>

    <ul className="dashboard-list">
      {tasks.map((t) => (
        <li key={t.id} className="dashboard-item">
          {t.title}
          <button onClick={() => deleteTask(t.id)} className="delete-btn">
            ✖
          </button>
        </li>
      ))}
    </ul>
  </div>
);

}

export default Dashboard;

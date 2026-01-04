import { useEffect, useState } from "react";
import "../styles/AdminDashboard.css";
import API from "../api";

function AdminDashboard({ setPage }) {
  const [tasks, setTasks] = useState([]);

  const load = async () => {
    try {
      const res = await API.get("/admin/tasks");
      setTasks(res.data);
    } catch (err) {
      alert("Access denied");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setPage("login");
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>Admin Dashboard 👑</h1>
        <button onClick={logout} className="logout-btn">
          Logout
        </button>
      </div>

      <table className="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Status</th>
            <th>User ID</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map(t => (
            <tr key={t.id}>
              <td>{t.id}</td>
              <td>{t.title}</td>
              <td>{t.status}</td>
              <td>{t.user_id}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminDashboard;

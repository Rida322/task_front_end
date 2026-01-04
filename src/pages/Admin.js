import { useEffect, useState } from "react";
import API from "../api";

function Admin() {
  const [tasks, setTasks] = useState([]);

  const load = async () => {
   const res = await API.get("/tasks");

    setTasks(res.data);
  };

  useEffect(() => { load(); }, []);

  return (
    <div style={{ padding: 50 }}>
      <h2>Admin Panel - All Users Tasks</h2>
      <ul>
        {tasks.map(t => (
          <li key={t.id}>
            {t.title} — User #{t.user_id}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Admin;

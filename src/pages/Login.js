import { useState } from "react";
import API from "../api";
import "../styles/auth.css";

function Login({ setPage }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

const login = async () => {
  try {
    const res = await API.post("/auth/login", { email, password });

    localStorage.setItem("token", res.data.token);
    localStorage.setItem("role", res.data.role);

    if (res.data.role === "admin") setPage("admin");
    else setPage("dashboard");

  } catch (err) {
    alert("Login failed");
  }
};



  return (
    <div className="auth-box">
      <h2>Login</h2>
      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={login}>Login</button>
      <p onClick={() => setPage("register")}>Create Account</p>
    </div>
  );
}

export default Login;

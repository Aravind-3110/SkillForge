import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import './Login.css'; // 👈 make sure this line is here

function Login({ setUserRole }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.get("http://localhost:8080/api/users");
      const users = response.data;

      const foundUser = users.find(
        (user) => user.username === username && user.password === password
      );

      if (foundUser) {
        setUserRole("user");

        // ✅ Save user in localStorage
        localStorage.setItem("user", JSON.stringify(foundUser));
        localStorage.setItem("userId", foundUser.id);         
        localStorage.setItem("username", foundUser.username); 

        navigate("/courses");
      } else {
        alert("Invalid credentials");
      }
    } catch (err) {
      console.error("Login failed:", err);
      alert("Server error. Try again later.");
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={handleLogin} className="login-form">
        <h2>Login</h2>
        <div>
          <label>Username</label>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button>Login</button>
        <div className="login-footer">
          Don’t have an account? <Link to="/register">Register now</Link>
        </div>
      </form>
    </div>
  );
}

export default Login;

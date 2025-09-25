import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contextapi/AuthContext";  // ✅ fixed path

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { setIsAdminLoggedIn } = useAuth();
  const navigate = useNavigate();

  // Base URL from environment variable
  const baseUrl = import.meta.env.VITE_API_URL;

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(`${baseUrl}/admin/checkadminlogin`, {
        username,
        password,
      });

      if (res.status === 200) {
        setIsAdminLoggedIn(true);
        navigate("/adminhome");
      }
    } catch (err) {
      alert("Invalid credentials. Please try again.");
      setIsAdminLoggedIn(false);
    }
  };

  return (
    <div className="container mt-5">
      <h2>Admin Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          className="form-control mb-3"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="form-control mb-3"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" className="btn btn-primary w-100">Login</button>
      </form>
    </div>
  );
}

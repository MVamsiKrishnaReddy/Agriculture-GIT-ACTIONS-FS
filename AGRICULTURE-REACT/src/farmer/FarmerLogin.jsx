import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contextapi/AuthContext";

export default function FarmerLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { setIsFarmerLoggedIn } = useAuth();
  const navigate = useNavigate();

  // Use environment variable
  const baseUrl = import.meta.env.VITE_API_URL;

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(`${baseUrl}/farmer/login`, {
        username,
        password,
      });

      if (res.data.success) {
        setIsFarmerLoggedIn(true);
        sessionStorage.setItem("farmerId", res.data.farmerId);
        navigate("/farmerhome");
      } else {
        alert("Invalid credentials. Please try again.");
        setIsFarmerLoggedIn(false);
      }
    } catch (err) {
      alert("Login failed. Try again.");
      setIsFarmerLoggedIn(false);
      console.error(err);
    }
  };

  return (
    <div className="container d-flex align-items-center justify-content-center min-vh-100">
      <div className="card shadow-sm p-4" style={{ maxWidth: "400px", width: "100%" }}>
        <h2 className="mb-4 text-center text-success">Farmer Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              type="text"
              placeholder="Username"
              className="form-control"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="password"
              placeholder="Password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-success w-100">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contextapi/AuthContext";  
import axios from "axios";

export default function CustomerLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { setIsCustomerLoggedIn } = useAuth();
  const navigate = useNavigate();

  // Base URL from environment variable
  const baseUrl = import.meta.env.VITE_API_URL;

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(`${baseUrl}/customer/customerlogin`, {
        username,
        password,
      });

      // The backend returns the customer object if login is successful
      if (res.status === 200 && res.data) {
        setIsCustomerLoggedIn(true);
        sessionStorage.setItem("customer", JSON.stringify(res.data)); // store full customer object
        navigate("/customerhome");
      } else {
        alert("Invalid credentials. Please try again.");
        setIsCustomerLoggedIn(false);
      }
    } catch (err) {
      alert("Login failed. Try again.");
      setIsCustomerLoggedIn(false);
      console.error(err);
    }
  };

  return (
    <div className="container mt-5">
      <h2>Customer Login</h2>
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
        <button type="submit" className="btn btn-primary">Login</button>
      </form>
    </div>
  );
}

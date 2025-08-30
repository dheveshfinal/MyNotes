import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios"; // ✅ fixed spelling

const Auth = () => {
  const [register, setRegister] = useState({ name: "", email: "", password: "" });
  const [login, setLogin] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  // Handle input change for register form
  const handleRegister = (e) => {
    const { name, value } = e.target;
    setRegister((prev) => ({ ...prev, [name]: value }));
  };

  // Handle input change for login form
  const handleLogin = (e) => {
    const { name, value } = e.target;
    setLogin((prev) => ({ ...prev, [name]: value }));
  };

  // Register submit
  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8000/register", register);
      setMessage(res.data.message || "Registered successfully!");
    } catch (err) {
      setMessage("Registration failed!");
    }
  };

  // Login submit
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8000/login", login);
      if (res.status === 200) {
        setMessage("Login successful!");
        navigate("/dashboard"); // ✅ redirect
      }
    } catch (err) {
      setMessage("Invalid login credentials!");
    }
  };

  return (
    <div className="auth-container">
      <div className="form-box">
        <h2>Register</h2>
        <form onSubmit={handleRegisterSubmit}>
          <label>Name</label>
          <input name="name" placeholder="Enter name" onChange={handleRegister} />

          <label>Email</label>
          <input name="email" placeholder="Enter email" onChange={handleRegister} />

          <label>Password</label>
          <input type="password" name="password" placeholder="Enter password" onChange={handleRegister} />

          <button type="submit">Register</button>
        </form>
      </div>

      <div className="form-box">
        <h2>Login</h2>
        <form onSubmit={handleLoginSubmit}>
          <label>Email</label>
          <input name="email" placeholder="Enter email" onChange={handleLogin} />

          <label>Password</label>
          <input type="password" name="password" placeholder="Enter password" onChange={handleLogin} />

          <button type="submit">Login</button>
        </form>
      </div>

      {message && <p className="message">{message}</p>}
    </div>
  );
};

export default Auth;

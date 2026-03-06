import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const result = login(formData.email, formData.password);

    if (!result.success) {
      alert(result.message);
      return;
    }

    const role = result.user.role;

    if (role === "ADMIN") navigate("/admin/dashboard");
    if (role === "STUDENT") navigate("/student/dashboard");
    if (role === "FACULTY") navigate("/faculty/dashboard");
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">📚</div>
          <h1 className="auth-title">Library Portal</h1>
          <p className="auth-subtitle">Sign in to continue</p>
        </div>

        <div className="auth-tabs">
          <Link
            to="/login"
            className={`auth-tab ${location.pathname === "/login" ? "active" : ""}`}
          >
            Login
          </Link>
          <Link
            to="/register"
            className={`auth-tab ${location.pathname === "/register" ? "active" : ""}`}
          >
            Register
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="form">
          <div className="input-group">
            <label className="input-label">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label className="input-label">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="primary-submit">
            Login
          </button>
        </form>

        <div className="auth-footer">
          Admin demo: <strong>admin@lms.com</strong> / <strong>admin123</strong>
        </div>
      </div>
    </div>
  );
}

export default Login;
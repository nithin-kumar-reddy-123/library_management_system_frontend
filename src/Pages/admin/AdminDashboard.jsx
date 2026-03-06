import React from "react";
import { useAuth } from "../../context/AuthContext";

function AdminDashboard() {
  const { user } = useAuth();

  return (
    <div className="page">
      <h1 className="page-title">Welcome, {user?.name || "Admin"}</h1>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3>Total Books</h3>
          <p>120</p>
        </div>
        <div className="dashboard-card">
          <h3>Available Books</h3>
          <p>85</p>
        </div>
        <div className="dashboard-card">
          <h3>Issued Books</h3>
          <p>35</p>
        </div>
        <div className="dashboard-card">
          <h3>Total Users</h3>
          <p>60</p>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
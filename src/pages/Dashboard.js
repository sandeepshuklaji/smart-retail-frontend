import React from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate(); // ✅ inside component

  return (
    <div>
      <h2>Dashboard</h2>

      <div style={{ display: "flex", gap: "20px" }}>

        <div
          onClick={() => navigate("/items")}
          style={{ padding: "20px", border: "1px solid #ccc", cursor: "pointer" }}
        >
          <h3>Inventory</h3>
          <p>Manage Items</p>
        </div>

        <div style={{ padding: "20px", border: "1px solid #ccc" }}>
          <h3>Billing</h3>
          <p>Create Invoice</p>
        </div>

        <div style={{ padding: "20px", border: "1px solid #ccc" }}>
          <h3>Reports</h3>
          <p>View Sales</p>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
import React from "react";
import { users } from "./data";
import "./style.css";
import Background from "./bg.jpg";

function AllData() {
  return (
    <div className="page">
      <div className="card">
        <h2>All Accounts</h2>
        {users.map((u, i) => (
          <div key={i} className="user">
            <p><b>Name:</b> {u.name}</p>
            <p><b>Email:</b> {u.email}</p>
            <p><b>Balance:</b> ₹{u.balance}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AllData;

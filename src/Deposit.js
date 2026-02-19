import React, { useState } from "react";
import { users } from "./data";
import "./style.css";
import Background from "./bg.jpg";

function Deposit() {
  const [email, setEmail] = useState("");
  const [amount, setAmount] = useState("");

  const deposit = () => {
    const user = users.find(u => u.email === email);
    if (!user) return alert("User not found");
    user.balance += Number(amount);
    alert("Deposit successful");
    setAmount("");
  };

  return (
    <div className="page">
      <div className="card">
        <h2>Deposit</h2>
        <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input placeholder="Amount" value={amount} onChange={e => setAmount(e.target.value)} />
        <button onClick={deposit}>Deposit</button>
      </div>
    </div>
  );
}

export default Deposit;

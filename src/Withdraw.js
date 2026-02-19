import React, { useState } from "react";
import { users } from "./data";
import "./style.css";

function Withdraw() {
  const [email, setEmail] = useState("");
  const [amount, setAmount] = useState("");

  const withdraw = () => {
    const user = users.find(u => u.email === email);
    if (!user) return alert("User not found");
    if (user.balance < amount) return alert("Insufficient balance");

    user.balance -= Number(amount);
    alert("Withdraw successful");
    setAmount("");
  };

  return (
    <div className="page">
      <div className="card">
        <h2>Withdraw</h2>
        <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input placeholder="Amount" value={amount} onChange={e => setAmount(e.target.value)} />
        <button onClick={withdraw}>Withdraw</button>
      </div>
    </div>
  );
}

export default Withdraw;

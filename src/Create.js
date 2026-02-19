import React, { useState } from "react";
import { users } from "./data";
import "./style.css";
import Background from "./bg.jpg";

function Create() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [balance, setBalance] = useState("");

  const createAccount = () => {
    users.push({ name, email, balance: Number(balance) });
    alert("Account created successfully");
    setName(""); setEmail(""); setBalance("");
  };

  return (
    <div className="page">
      <div className="card">
        <h2>Create Account</h2>
        <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
        <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input placeholder="Initial Balance" value={balance} onChange={e => setBalance(e.target.value)} />
        <button onClick={createAccount}>Create</button>
      </div>
    </div>
  );
}

export default Create;

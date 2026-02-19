import React from "react";
import { Link } from "react-router-dom";
import "./style.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">🏦 Virtual Bank</h2>
      <div className="nav-links">
        <Link to="/">Create</Link>
        <Link to="/deposit">Deposit</Link>
        <Link to="/withdraw">Withdraw</Link>
        <Link to="/alldata">AllData</Link>
      </div>
    </nav>
  );
}

export default Navbar;

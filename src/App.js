import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Create from "./Create";
import Deposit from "./Deposit";
import Withdraw from "./Withdraw";
import AllData from "./Alldata.js";
import Background from "./bg.jpg"; 

function App() {
  return (
    <BrowserRouter>
      {/* Wrapper div for background */}
      <div
        style={{
          minHeight: "100vh",
          backgroundImage: `url(${Background})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Navbar />
        <Routes>
          <Route path="/" element={<Create />} />
          <Route path="/deposit" element={<Deposit />} />
          <Route path="/withdraw" element={<Withdraw />} />
          <Route path="/alldata" element={<AllData />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

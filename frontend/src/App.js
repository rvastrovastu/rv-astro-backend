import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Kundali from "./pages/Kundali";
import AIChat from "./pages/AIChat";
import Panchang from "./pages/Panchang";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/kundali" element={<Kundali />} />
        <Route path="/ai" element={<AIChat />} />
        <Route path="/panchang" element={<Panchang />} />
      </Routes>
    </Router>
  );
}

export default App;
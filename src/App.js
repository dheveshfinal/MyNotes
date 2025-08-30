import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Auth from "./components/auth";      // Capitalized ✅
import Dashboard from "./components/dashboard"; // Capitalized ✅
import Add_data from "./components/add_data"
import Category from "./components/category"
import "./App.css";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Auth />} />
        <Route path="/dashboard" element={<Dashboard />} /> {/* Capitalized ✅ */}
        <Route path="/add_data" element={<Add_data/>}/>
        <Route path="/category/:categoryName" element={<Category />} />
      </Routes>
    </Router>
  );
}

export default App;

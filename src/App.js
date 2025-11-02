// src/App.js
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/common/Home";
import Materials from "./pages/materials/Materials";
import Addmaterial from "./pages/materials/Add-material";
import Dashboard from "./pages/materials/Dashboard";

// assets + menus ของ mat_system
import menus from "./pages/Menus";
import mat from "./img/mat.png";

function App() {
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={<Home menus={menus} logo={mat} title="ระบบเบิกจ่ายวัสดุ" />}
        />
        <Route
          path="/home"
          element={<Home menus={menus} logo={mat} title="ระบบเบิกจ่ายวัสดุ" />}
        />
        <Route path="/materials/dashboard" element={<Dashboard />} />
        <Route path="/materials/materials" element={<Materials />} />
        <Route path="/materials/Add-material" element={<Addmaterial />} />
      </Routes>
    </Router>
  );
}

export default App;

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import PatientForm from "./components/PatientForm";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Login from "./pages/Login";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <BrowserRouter>
  <div className="app">
    <Sidebar isOpen={sidebarOpen} />

    <div className={`content-area ${sidebarOpen ? "sidebar-open" : "sidebar-closed"}`}>
      <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      <div className="scrollable-content">
        <div className="content-wrapper"> {/* 👈 ADD THIS */}
          <Routes>
            <Route path="/" element={<PatientForm />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </div>
      </div>
    </div>
  </div>
</BrowserRouter>

  );
}

export default App;

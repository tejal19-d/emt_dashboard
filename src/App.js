import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Login from "./pages/Login";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("form"); // "form" or "database"

  return (
    <BrowserRouter basename={process.env.PUBLIC_URL}>
      <div className="app">
        <Sidebar 
          isOpen={sidebarOpen} 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
        />

        <div className={`content-area ${sidebarOpen ? "sidebar-open" : "sidebar-closed"}`}>
          <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

          <div className="scrollable-content">
            <div className="content-wrapper">
              <Routes>
                <Route 
                  path="/" 
                  element={<Dashboard activeTab={activeTab} setActiveTab={setActiveTab} />} 
                />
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

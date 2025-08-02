import React, { useState } from "react";
import "./Navbar.css";
import { FaUserCircle, FaBars } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Navbar = ({ toggleSidebar }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate(); // Hook to navigate

  return (
    <div className="navbar">
      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <FaBars onClick={toggleSidebar} style={{ cursor: "pointer" }} />
        
        {/* Clickable title */}
        <h1
          className="navbar-title"
          onClick={() => navigate("/")}
          style={{ cursor: "pointer" }}
          title="Go to Home"
        >
          Hospital Monitoring Dashboard
        </h1>
      </div>

      <div className="admin-section" onClick={() => setDropdownOpen(!dropdownOpen)}>
        <FaUserCircle size={22} style={{ marginRight: "6px" }} />
        <span>Admin</span>
        {dropdownOpen && (
          <div className="admin-dropdown">
            <div className="dropdown-item" onClick={() => navigate("/profile")}>Profile</div>
            <div className="dropdown-item" onClick={() => navigate("/settings")}>Settings</div>
            <div className="dropdown-item" onClick={() => navigate("/login")}>Login</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;

import React from "react";
import "./Sidebar.css";
import {
  FaHospitalUser,
  FaUserInjured,
  FaNotesMedical,
  FaHeartbeat,
  FaPlusCircle,
  FaDatabase,
} from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";

import logoImg from "../assets/logo.jpg";

const Sidebar = ({ isOpen, activeTab, setActiveTab }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (location.pathname !== "/") {
      navigate("/");
    }
  };

  const handleSubLinkClick = (e, targetId) => {
    e.preventDefault();
    handleTabChange("form");
    setTimeout(() => {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 100);
  };

  return (
    <div className={`sidebar ${isOpen ? "open" : "closed"}`}>
      <div 
        className="sidebar-logo-container" 
        onClick={() => handleTabChange("form")} 
        style={{ cursor: "pointer" }}
      >
        <img src={logoImg} alt="EMT Logo" className="sidebar-logo" />
      </div>
      <ul className="sidebar-menu">
        <li className={activeTab === "form" && location.pathname === "/" ? "active" : ""}>
          <button onClick={() => handleTabChange("form")} className="tab-button">
            <FaPlusCircle /> <span>Add Patient</span>
          </button>
        </li>

        {activeTab === "form" && location.pathname === "/" && (
          <ul className="sidebar-sub-menu">
            <li>
              <a href="#hospital-info" onClick={(e) => handleSubLinkClick(e, "hospital-info")}>
                <FaHospitalUser /> <span>Hospital Info</span>
              </a>
            </li>
            <li>
              <a href="#demography" onClick={(e) => handleSubLinkClick(e, "demography")}>
                <FaUserInjured /> <span>Demography</span>
              </a>
            </li>
            <li>
              <a href="#history" onClick={(e) => handleSubLinkClick(e, "history")}>
                <FaNotesMedical /> <span>History</span>
              </a>
            </li>
            <li>
              <a href="#examination" onClick={(e) => handleSubLinkClick(e, "examination")}>
                <FaHeartbeat /> <span>Examination</span>
              </a>
            </li>
          </ul>
        )}

        <li className={activeTab === "database" && location.pathname === "/" ? "active" : ""}>
          <button onClick={() => handleTabChange("database")} className="tab-button">
            <FaDatabase /> <span>Patients Database</span>
          </button>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;

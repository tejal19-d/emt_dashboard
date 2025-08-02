import React from "react";
import "./Sidebar.css";
import {
  FaHospitalUser,
  FaUserInjured,
  FaNotesMedical,
  FaHeartbeat,
} from "react-icons/fa";

const Sidebar = ({ isOpen }) => {
  return (
    <div className={`sidebar ${isOpen ? "open" : "closed"}`}>
      <h2 className="sidebar-title">🏥 MedDash</h2>
      <ul className="sidebar-menu">
        <li>
          <a href="#hospital-info">
            <FaHospitalUser /> <span>Hospital Info</span>
          </a>
        </li>
        <li>
          <a href="#demography">
            <FaUserInjured /> <span>Demography</span>
          </a>
        </li>
        <li>
          <a href="#history">
            <FaNotesMedical /> <span>History</span>
          </a>
        </li>
        <li>
          <a href="#examination">
            <FaHeartbeat /> <span>Examination</span>
          </a>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;

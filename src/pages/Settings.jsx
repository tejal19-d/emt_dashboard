import React from "react";
import "./Settings.css";

const Settings = () => {
  return (
    <div className="settings-container">
      <h2>Settings</h2>

      <div className="setting-section">
        <label>Change Email</label>
        <input type="email" placeholder="Enter new email" />
      </div>

      <div className="setting-section">
        <label>Change Password</label>
        <input type="password" placeholder="Enter new password" />
      </div>

      <button className="settings-btn">Save Changes</button>
    </div>
  );
};

export default Settings;

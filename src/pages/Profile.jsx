import React from "react";
import "./Profile.css";

const Profile = () => {
  return (
    <div className="profile-container">
      <h2 className="profile-title">Admin Profile</h2>

      <div className="profile-card">
        <div className="profile-info">
          <div className="info-item">
            <label>Email:</label>
            <p>admin@example.com</p>
          </div>
          <div className="info-item">
            <label>Role:</label>
            <p>Administrator</p>
          </div>
          <div className="info-item">
            <label>Hospital:</label>
            <p>Carewell Hospital</p>
          </div>
        </div>
      </div>

      <button className="edit-btn">Edit Profile</button>
    </div>
  );
};

export default Profile;

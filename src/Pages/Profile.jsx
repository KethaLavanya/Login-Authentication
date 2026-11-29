import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/css/Profile.css";
import profilePic from "../assets/images/profile.jpg";
import backendApi from "../Utils/httpClient.js";

function Profile() {
  const [user, setUser] = useState({
    fullName: "",
    email: "",
  });
  const navigate = useNavigate();
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await backendApi.get("/profile");
        setUser(res.data.data); // adjust based on your API response
      } catch (error) {
        console.log("Profile error:", error.response?.data || error.message);
      }
    };

    fetchProfile();
  }, []);
  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-banner"></div>

        <div className="profile-image">
          <img src={profilePic} alt="profile" />
        </div>

        <div className="profile-content">
          <h2>{user.fullName}</h2>
          <p className="username">@lavanya</p>
          <p className="bio">Web Developer | MERN Stack Enthusiast</p>

          <div className="info-box">
            <div className="info-row">
              <span>Email</span>
              <span>{user.email}</span>
            </div>

            <div className="info-row">
              <span>Phone</span>
              <span>+91 98765 43210</span>
            </div>

            <div className="info-row">
              <span>Location</span>
              <span>Hyderabad, India</span>
            </div>

            <div className="info-row">
              <span>Joined</span>
              <span>May 2024</span>
            </div>
          </div>

          <button
            className="edit-btn"
            onClick={() => navigate("/edit-profile")}
          >
            Edit Profile
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;

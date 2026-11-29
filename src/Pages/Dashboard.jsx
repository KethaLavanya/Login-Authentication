import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/css/Dashboard.css";
import logo from "../assets/images/logo_pic-removebg-preview.png";

function Dashboard() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className={`sidebar ${isOpen ? "active" : ""}`}>
        <div className="close-icon" onClick={() => setIsOpen(false)}>
          ✖
        </div>
        <div className="logo">
          <img src={logo} alt="logo" width="120" />
        </div>

        <ul>
          <li className="active">🏠 Dashboard</li>

          <li onClick={() => navigate("/profile")}>👤 Profile</li>

          <li>💬 Messages</li>

          <li>🔔 Notifications</li>

          <li>⚙️ Settings</li>
        </ul>

        <button className="logout-btn" onClick={handleLogout}>
          🚪 Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Top Bar */}
        <div className="top-bar">
          <div className="menu-icon" onClick={() => setIsOpen(!isOpen)}>
            ☰
          </div>

          <div className="user-profile">
            <img src="https://i.pravatar.cc/40" alt="user" />
            <span>Lavanya Ketha</span>
            <span>▼</span>
          </div>
        </div>

        {/* Header */}
        <div className="header">
          <h2>Welcome back, Lavanya! 👋</h2>
          <p>Here's what's happening today.</p>
        </div>

        {/* Stats Cards */}
        <div className="cards">
          <div className="card">
            <h3>128</h3>
            <p>Total Posts</p>
          </div>

          <div className="card">
            <h3>2.4K</h3>
            <p>Followers</p>
          </div>

          <div className="card">
            <h3>320</h3>
            <p>Following</p>
          </div>

          <div className="card">
            <h3>45</h3>
            <p>Messages</p>
          </div>
        </div>

        {/* Activity + Actions */}
        <div className="content-section">
          {/* Recent Activity */}
          <div className="activity">
            <h3>Recent Activity</h3>

            <ul>
              <li>🟢 New follower • 2 min ago</li>

              <li>💙 Your post got 25 likes • 1 hour ago</li>

              <li>💜 New message from Alex • 3 hours ago</li>

              <li>🔵 Your profile was viewed • 5 hours ago</li>
            </ul>
          </div>

          {/* Quick Actions */}
          <div className="actions">
            <h3>Quick Actions</h3>

            <button>Create Post</button>

            <button onClick={() => navigate("/profile")}>Edit Profile</button>

            <button>View Messages</button>

            <button>Account Settings</button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;

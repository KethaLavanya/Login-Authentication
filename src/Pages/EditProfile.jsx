import { useState } from "react";
import axios from "axios";
import "../assets/css/EditProfile.css";

function EditProfile() {
  const [name, setName] = useState("John Doe");
  const [email, setEmail] = useState("john.doe@email.com");
  const [phone, setPhone] = useState("+91 98765 43210");
  const [location, setLocation] = useState("Hyderabad, India");

  const handleSave = async () => {
    try {
      console.log(
        "API URL:",
        "http://localhost:5000/api/editProfile/update-profile",
      );

      console.log("Token:", localStorage.getItem("token"));

      const response = await axios.put(
        "http://localhost:5000/api/editProfile/update-profile",
        {
          name,
          email,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        },
      );

      console.log("Response:", response.data);
      alert(response.data.message);
    } catch (error) {
      console.log("Error:", error);

      if (error.response) {
        console.log("Status:", error.response.status);
        console.log("Data:", error.response.data);
      }

      alert("Update Failed");
    }
  };

  return (
    <div className="edit-profile-container">
      <div className="edit-profile-card">
        <h2>Edit Profile</h2>

        <div className="input-group">
          <label>Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Phone</label>
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Location</label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>

        <button className="save-btn" onClick={handleSave}>
          Save Changes
        </button>
      </div>
    </div>
  );
}

export default EditProfile;

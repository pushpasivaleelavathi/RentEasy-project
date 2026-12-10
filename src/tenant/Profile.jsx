
import { useState } from "react";
import { UserRound, Save, Mail, Phone, MapPin } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "./Profile.css";

function Profile() {
  const { currentUser } = useAuth();

  const storageKey = `tenantProfile_${currentUser?.id}`;

  const savedProfile = JSON.parse(localStorage.getItem(storageKey) || "{}");

  const [address, setAddress] = useState(savedProfile.address || "");
  const [city, setCity] = useState(savedProfile.city || "");
  const [message, setMessage] = useState("");

  const saveProfile = () => {
    localStorage.setItem(storageKey, JSON.stringify({ address, city }));
    setMessage("Profile updated successfully!");
  };

  return (
    <div className="tenant-profile-page">
      <div className="tenant-profile-heading">
        <h2>My Profile</h2>
        <p>Manage your personal information.</p>
      </div>

      <div className="tenant-profile-layout">
        <div className="tenant-profile-card">
          <div className="tenant-profile-cover" />
          <div className="tenant-profile-avatar">
            {currentUser?.name?.charAt(0).toUpperCase() || "T"}
          </div>
          <h3>{currentUser?.name || "Tenant"}</h3>
          <span>Registered Tenant</span>
          <div className="tenant-profile-contact">
            <p><Mail size={16} /> {currentUser?.email}</p>
            <p><Phone size={16} /> {currentUser?.phone || "Not provided"}</p>
          </div>
        </div>

        <div className="tenant-profile-form-card">
          <h3><UserRound size={20} /> Personal Information</h3>

          <div className="tenant-profile-fields">
            <label>
              Full Name
              <input value={currentUser?.name || ""} readOnly />
            </label>

            <label>
              Email Address
              <input value={currentUser?.email || ""} readOnly />
            </label>

            <label>
              Phone Number
              <input value={currentUser?.phone || ""} readOnly />
            </label>

            <label>
              Address
              <input value={address} onChange={e => setAddress(e.target.value)} placeholder="Enter your address" />
            </label>

            <label>
              City
              <input value={city} onChange={e => setCity(e.target.value)} placeholder="Enter your city" />
            </label>
          </div>

          {message && <p className="tenant-profile-success">{message}</p>}

          <button className="tenant-profile-save" onClick={saveProfile}>
            <Save size={17} /> Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;

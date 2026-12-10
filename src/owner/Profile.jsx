
import { useState } from "react";
import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  Save,
  ShieldCheck,
  Building2
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import "./Profile.css";

function Profile() {
  const { currentUser } = useAuth();

  const profileKey = `ownerProfile_${currentUser?.id}`;

  const [address, setAddress] = useState(() => {
    const saved = JSON.parse(
      localStorage.getItem(profileKey) || "{}"
    );

    return saved.address || "";
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem(
      profileKey,
      JSON.stringify({ address })
    );

    alert("Profile updated successfully!");
  };

  const initial = currentUser?.name
    ? currentUser.name.charAt(0).toUpperCase()
    : "O";

  return (
    <div className="owner-profile-page">

      {/* PAGE HEADING */}
      <div className="profile-heading">
        <div>
          <h1>My Profile</h1>
          <p>Manage your account information and personal details.</p>
        </div>
      </div>

      {/* PROFILE LAYOUT */}
      <div className="profile-layout">

        {/* LEFT PROFILE CARD */}
        <div className="profile-sidebar-card">

          <div className="profile-cover"></div>

          <div className="profile-avatar">
            {initial}
          </div>

          <div className="profile-user-info">
            <h2>{currentUser?.name || "Owner Name"}</h2>
            <p>Property Owner</p>
          </div>

          <div className="profile-divider"></div>

          <div className="profile-side-detail">
            <Mail size={17} />
            <span>{currentUser?.email || "No email available"}</span>
          </div>

          <div className="profile-side-detail">
            <Phone size={17} />
            <span>{currentUser?.phone || "No phone available"}</span>
          </div>

          <div className="profile-account-status">
            <ShieldCheck size={18} />
            <span>Registered Account</span>
          </div>

          <div className="profile-side-footer">
            <Building2 size={17} />
            <span>RentEasy Owner Account</span>
          </div>

        </div>

        {/* RIGHT INFORMATION CARD */}
        <div className="profile-details-card">

          <div className="profile-section-heading">
            <div className="profile-section-icon">
              <UserRound size={20} />
            </div>

            <div>
              <h2>Personal Information</h2>
              <p>Your registered account details</p>
            </div>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="profile-form-grid">

              <div className="profile-field">
                <label>Full Name</label>
                <div className="profile-input-wrapper">
                  <UserRound size={17} />
                  <input
                    type="text"
                    value={currentUser?.name || ""}
                    readOnly
                  />
                </div>
              </div>

              <div className="profile-field">
                <label>Email Address</label>
                <div className="profile-input-wrapper">
                  <Mail size={17} />
                  <input
                    type="email"
                    value={currentUser?.email || ""}
                    readOnly
                  />
                </div>
              </div>

              <div className="profile-field">
                <label>Phone Number</label>
                <div className="profile-input-wrapper">
                  <Phone size={17} />
                  <input
                    type="tel"
                    value={currentUser?.phone || ""}
                    readOnly
                  />
                </div>
              </div>

              <div className="profile-field">
                <label>Account Role</label>
                <div className="profile-input-wrapper">
                  <Building2 size={17} />
                  <input
                    type="text"
                    value="Property Owner"
                    readOnly
                  />
                </div>
              </div>

            </div>

            <div className="profile-address-section">

              <div className="profile-address-heading">
                <MapPin size={19} />
                <div>
                  <h3>Address Information</h3>
                  <p>Add or update your residential address.</p>
                </div>
              </div>

              <div className="profile-field">
                <label>Full Address</label>
                <textarea
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Enter your complete address..."
                  rows="4"
                />
              </div>

            </div>

            <div className="profile-form-footer">
              <span>
                <ShieldCheck size={15} />
                Your information is stored in your account.
              </span>

              <button type="submit">
                <Save size={17} />
                Save Changes
              </button>
            </div>

          </form>
        </div>

      </div>
    </div>
  );
}

export default Profile;

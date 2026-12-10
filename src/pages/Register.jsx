
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  Home, Eye, EyeOff, Mail, LockKeyhole,
  User, Phone, ShieldCheck, Zap, Handshake
} from "lucide-react";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("tenant");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!name.trim() || !email.trim() || !phone.trim() ||
        !password || !confirmPassword) {
      setError("Please fill all fields!");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters!");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    const result = register({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      password,
      role
    });

    if (!result.success) {
      setError(result.message);
      return;
    }

    setSuccess("Account created successfully!");

    setTimeout(() => navigate("/"), 1200);
  };

  return (
    <div className="auth-container">

      {/* SAME LEFT HERO SECTION */}
      <section className="auth-hero">

        <img
          className="hero-image"
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400"
          alt="Modern rental house"
        />

        <div className="hero-overlay"></div>

        <div className="hero-content">

          <div className="hero-logo">
            <Home size={42} />
            <span>Rent<span className="logo-highlight">Easy</span></span>
          </div>

          <p className="hero-tagline">Find. Rent. Live Easy.</p>

          <div className="hero-description">
            <h1>
              Your Perfect <br />
              <span>Rental Home</span> Awaits!
            </h1>

            <p>
              Discover verified properties, connect with owners
              and find your dream home with ease.
            </p>
          </div>

          <div className="hero-features">
            <div>
              <ShieldCheck />
              <span>Verified Listings</span>
            </div>

            <div>
              <Zap />
              <span>Easy Booking</span>
            </div>

            <div>
              <Handshake />
              <span>Trusted Community</span>
            </div>
          </div>

        </div>
      </section>

      {/* RIGHT REGISTRATION CARD */}
      <section className="auth-form-section">

        <div className="auth-card register-card">

          <div className="form-logo">
            <Home size={40} />
            <h1>Rent<span>Easy</span></h1>
          </div>

          <h2>Create Account</h2>

          <p className="form-subtitle">
            Join RentEasy and find your perfect home
          </p>

          <form onSubmit={handleRegister}>

            <label>Full Name</label>
            <div className="input-wrapper">
              <User size={19} />
              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <label>Email Address</label>
            <div className="input-wrapper">
              <Mail size={19} />
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <label>Phone Number</label>
            <div className="input-wrapper">
              <Phone size={19} />
              <input
                type="tel"
                placeholder="Enter your phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <label>Password</label>
            <div className="input-wrapper">
              <LockKeyhole size={19} />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Create password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>

            <label>Confirm Password</label>
            <div className="input-wrapper">
              <LockKeyhole size={19} />
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
              >
                {showConfirmPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>

            <label>Register As</label>
            <div className="input-wrapper">
              <Home size={19} />
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="tenant">Tenant</option>
                <option value="owner">Property Owner</option>
              </select>
            </div>

            {error && (
              <p className="error-message">{error}</p>
            )}

            {success && (
              <p className="success-message">{success}</p>
            )}

            <button type="submit" className="auth-button">
              Create Account
            </button>

          </form>

          <div className="auth-footer">
            Already have an account?
            <Link to="/"> Login</Link>
          </div>

        </div>
      </section>

    </div>
  );
}

export default Register;

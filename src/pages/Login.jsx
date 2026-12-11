import { migrateLocalStorageToFirebase } from "../utils/storage";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  Home, Eye, EyeOff, Mail, LockKeyhole,
  ShieldCheck, Zap, Handshake, ArrowRight
} from "lucide-react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill all fields!");
      return;
    }

    const result = await login(
      email.trim().toLowerCase(),
      password
    );

    if (!result.success) {
      setError(result.message);
      return;
    }
    
    try {
      await migrateLocalStorageToFirebase(result.user.id);
    } catch (error) {
      console.error("Data migration failed:", error);
      setError("Data migration failed: " + error.message);
      return;
    }

    navigate(
      result.user.role === "owner"
        ? "/owner-dashboard"
        : "/tenant-dashboard"
    );
  };

  return (
    <div className="auth-container">

      <section className="auth-hero">

        <img
          className="hero-image"
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400"
          alt="Beautiful modern rental house"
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

        <div className="hero-bottom-shape"></div>
      </section>

      <section className="auth-form-section">

        <div className="auth-card">

          <div className="form-logo">
            <Home size={43} />
            <h1>Rent<span>Easy</span></h1>
          </div>

          <h2>Welcome Back!</h2>
          <p className="form-subtitle">
            Login to continue your journey
          </p>

          <form onSubmit={handleLogin}>

            <label>Email Address</label>

            <div className="input-wrapper">
              <Mail size={20} />
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <label>Password</label>

            <div className="input-wrapper">
              <LockKeyhole size={20} />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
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

            {error && (
              <p className="error-message">{error}</p>
            )}

            <button type="submit" className="auth-button">
              Login <ArrowRight size={21} />
            </button>

          </form>

          <div className="auth-footer">
            Don't have an account?
            <Link to="/register"> Register</Link>
          </div>

        </div>
      </section>

    </div>
  );
}

export default Login;

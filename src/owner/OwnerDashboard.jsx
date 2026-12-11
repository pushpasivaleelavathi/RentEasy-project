import { useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  LayoutDashboard, Building2, PlusCircle, CalendarCheck,
  Users, Wallet, Star, UserRound, LogOut,
  MessageCircle, Bell
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

import Dashboard from "./Dashboard";
import MyProperties from "./MyProperties";
import AddProperty from "./AddProperty";
import Bookings from "./Bookings";
import Tenants from "./Tenants";
import Payments from "./Payments";
import Reviews from "./Reviews";
import Profile from "./Profile";
import Messages from "./Messages";
import Notifications from "./Notifications";

import "./OwnerDashboard.css";

function OwnerDashboard() {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "My Properties", icon: Building2 },
    { name: "Add Property", icon: PlusCircle },
    { name: "Bookings", icon: CalendarCheck },
    { name: "Tenants", icon: Users },
    { name: "Messages", icon: MessageCircle },
    { name: "Notifications", icon: Bell },
    { name: "Payments", icon: Wallet },
    { name: "Reviews", icon: Star },
    { name: "Profile", icon: UserRound }
  ];

  const renderPage = () => {
    switch (activeTab) {
      case "Dashboard": return <Dashboard />;
      case "My Properties": return <MyProperties />;
      case "Add Property": return <AddProperty />;
      case "Bookings": return <Bookings />;
      case "Tenants": return <Tenants />;
      case "Messages": return <Messages />;
      case "Notifications": return <Notifications />;
      case "Payments": return <Payments />;
      case "Reviews": return <Reviews />;
      case "Profile": return <Profile />;
      default: return <Dashboard />;
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate("/", { replace: true });
  };

  return (
    <div className="owner-layout">
      <aside className="owner-sidebar">
        <h2 className="owner-logo">Rent<span>Easy</span></h2>
        <p className="owner-role">OWNER PANEL</p>

        <nav className="owner-menu">
          {menuItems.map(item => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={activeTab === item.name ? "active" : ""}
                onClick={() => setActiveTab(item.name)}
              >
                <Icon size={19}/>
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <button className="owner-logout" onClick={handleLogout}>
          <LogOut size={18}/> Logout
        </button>
      </aside>

      <main className="owner-main">
        <section className="owner-content">
          {renderPage()}
        </section>
      </main>
    </div>
  );
}

export default OwnerDashboard;

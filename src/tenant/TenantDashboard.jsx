
import { useState } from "react";
import {
  LayoutDashboard,
  Search,
  Heart,
  CalendarDays,
  MessageCircle,
  Bell,
  CreditCard,
  UserRound,
  LogOut,
  Menu,
  X
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

import Dashboard from "./Dashboard";
import BrowseProperties from "./BrowseProperties";
import SavedProperties from "./SavedProperties";
import MyBookings from "./MyBookings";
import Messages from "./Messages";
import Notifications from "./Notifications";
import MyPayments from "./MyPayments";
import Profile from "./Profile";
import PropertyDetails from "./PropertyDetails";
import "./TenantDashboard.css";

function TenantDashboard() {
  const { currentUser, logout } = useAuth();

  const [activeTab, setActiveTab] = useState("Dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const navigate = useNavigate();
  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Browse Properties", icon: Search },
    { name: "Saved Properties", icon: Heart },
    { name: "My Bookings", icon: CalendarDays },
    { name: "Messages", icon: MessageCircle },
    { name: "Notifications", icon: Bell },
    { name: "My Payments", icon: CreditCard },
    { name: "Profile", icon: UserRound }
  ];

  const renderPage = () => {
    switch (activeTab) {
      case "Dashboard":
        return <Dashboard />;
      case "Browse Properties":
        return selectedProperty ? (
        <PropertyDetails
        property={selectedProperty}
        onBack={() => setSelectedProperty(null)}
        /> 
        ) : (
        <BrowseProperties onViewProperty={setSelectedProperty} />
        );
      case "Saved Properties":
        return <SavedProperties />;
      case "My Bookings":
        return <MyBookings />;
      case "Messages":
        return <Messages />;
      case "Notifications":
        return <Notifications />;
      case "My Payments":
        return <MyPayments />;
      case "Profile":
        return <Profile />;
      default:
        return <Dashboard />;
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate("/", { replace: true });
  };

  return (
    <div className="tenant-layout">

      <aside className={`tenant-sidebar ${menuOpen ? "open" : ""}`}>

        <div className="tenant-logo">
          <h2>RentEasy</h2>
          <p>Find your perfect space</p>
        </div>

        <div className="tenant-menu">
          <p className="tenant-menu-title">MAIN MENU</p>

          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`tenant-menu-item ${
                  activeTab === item.name ? "active" : ""
                }`}
                onClick={() => {
                  setActiveTab(item.name);
                  setMenuOpen(false);
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </div>

        <button className="tenant-logout" onClick={handleLogout}>
          <LogOut size={19} />
          Logout
        </button>

      </aside>

      <main className="tenant-main">

        <header className="tenant-header">

          <button
            className="tenant-mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

        </header>

        <section className="tenant-content">
          {renderPage()}
        </section>

      </main>
    </div>
  );
}

export default TenantDashboard;

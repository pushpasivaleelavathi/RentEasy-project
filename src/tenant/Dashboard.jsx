
import { useMemo } from "react";
import {
  Search, Heart, CalendarCheck, Bell,
  Building2, ArrowRight
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "./Dashboard.css";

function Dashboard() {
  const { currentUser } = useAuth();

  const properties = useMemo(() => {
    return JSON.parse(localStorage.getItem("ownerProperties") || "[]")
      .filter(p => (p.status || "Available").toLowerCase() === "available");
  }, []);

  const bookings = JSON.parse(localStorage.getItem("ownerBookings") || "[]")
    .filter(b => b.tenantId === currentUser?.id);

  const saved = JSON.parse(
    localStorage.getItem(`tenantSaved_${currentUser?.id}`) || "[]"
  );

  const notifications = JSON.parse(
    localStorage.getItem("tenantNotifications") || "[]"
  ).filter(n => n.tenantId === currentUser?.id);

  const stats = [
    { title: "Available Properties", value: properties.length, icon: Building2 },
    { title: "Saved Properties", value: saved.length, icon: Heart },
    { title: "My Bookings", value: bookings.length, icon: CalendarCheck },
    { title: "Notifications", value: notifications.length, icon: Bell }
  ];

  return (
    <div className="tenant-dashboard-page">
      <div className="tenant-welcome">
        <div>
          <h2>Welcome, {currentUser?.name || "Tenant"}!</h2>
          <p>Find your perfect place with RentEasy.</p>
        </div>
        <div className="welcome-icon">🏡</div>
      </div>

      <div className="tenant-stats">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <div className="tenant-stat-card" key={item.title}>
              <div className="tenant-stat-icon"><Icon size={23} /></div>
              <div>
                <h3>{item.value}</h3>
                <p>{item.title}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="tenant-section-heading">
        <div>
          <h2>Recently Added Properties</h2>
          <p>Explore the latest available properties.</p>
        </div>
      </div>

      <div className="tenant-recent-grid">
        {properties.slice(-3).reverse().map(property => (
          <div className="tenant-recent-card" key={property.id}>
            {property.image ? (
              <img src={property.image} alt={property.name || property.title} />
            ) : (
              <div className="tenant-no-image">🏠</div>
            )}
            <div className="tenant-recent-info">
              <h3>{property.name || property.title}</h3>
              <p>{property.location}</p>
              <strong>₹{Number(property.rent || 0).toLocaleString("en-IN")} / month</strong>
            </div>
          </div>
        ))}

        {properties.length === 0 && (
          <p className="tenant-empty">No properties available yet.</p>
        )}
      </div>
    </div>
  ); 
}

export default Dashboard;

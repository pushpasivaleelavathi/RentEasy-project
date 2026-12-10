
import { useEffect, useState } from "react";
import { Bell, CheckCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "./Notifications.css";

function Notifications() {
  const { currentUser } = useAuth();
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const all = JSON.parse(localStorage.getItem("tenantNotifications") || "[]");
    const mine = all.filter(n => n.tenantId === currentUser?.id);
    setNotifications(mine);
  }, [currentUser?.id]);

  const markAllRead = () => {
    const all = JSON.parse(localStorage.getItem("tenantNotifications") || "[]");
    const updated = all.map(n =>
      n.tenantId === currentUser?.id ? { ...n, read: true } : n
    );
    localStorage.setItem("tenantNotifications", JSON.stringify(updated));
    setNotifications(updated.filter(n => n.tenantId === currentUser?.id));
  };

  return (
    <div className="tenant-notifications-page">
      <div className="notifications-heading">
        <div>
          <h2>Notifications</h2>
          <p>Stay updated about your property requests.</p>
        </div>
        <button onClick={markAllRead}><CheckCheck size={16} /> Mark all read</button>
      </div>

      <div className="notifications-list">
        {notifications.length === 0 && (
          <div className="notifications-empty">
            <Bell size={38} />
            <h3>No notifications</h3>
            <p>New updates will appear here.</p>
          </div>
        )}

        {notifications.slice().reverse().map(n => (
          <div className={`tenant-notification ${n.read ? "" : "unread"}`} key={n.id}>
            <div className="notification-icon"><Bell size={19} /></div>
            <div className="notification-info">
              <h3>{n.title}</h3>
              <p>{n.message}</p>
              <small>{new Date(n.date).toLocaleString()}</small>
            </div>
            {!n.read && <span className="notification-dot" />}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Notifications;

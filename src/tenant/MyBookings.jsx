
import { useEffect, useState } from "react";
import { CalendarDays, MapPin } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "./MyBookings.css";

function MyBookings() {
  const { currentUser } = useAuth();
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const all = JSON.parse(localStorage.getItem("ownerBookings") || "[]");
    setBookings(all.filter(b => b.tenantId === currentUser?.id));
  }, [currentUser?.id]);

  return (
    <div className="mybookings-page">
      <div className="mybookings-heading">
        <h2>My Bookings</h2>
        <p>Track your property booking requests.</p>
      </div>

      <div className="mybookings-list">
        {bookings.length === 0 && (
          <div className="bookings-empty">
            <CalendarDays size={38} />
            <h3>No booking requests yet</h3>
            <p>Send a booking request from Browse Properties.</p>
          </div>
        )}

        {bookings.slice().reverse().map(booking => (
          <div className="booking-card" key={booking.id}>
            <div className="booking-card-top">
              <div>
                <h3>{booking.propertyName || booking.property || "Property"}</h3>
                <p><MapPin size={15} /> {booking.location || "Property location"}</p>
              </div>
              <span className={`booking-status ${(booking.status || "Pending").toLowerCase()}`}>
                {booking.status || "Pending"}
              </span>
            </div>

            <div className="booking-meta">
              <span><CalendarDays size={16} /> Requested: {booking.date || booking.visitDate || "-"}</span>
              <span>Owner: {booking.ownerName || "Property Owner"}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyBookings;

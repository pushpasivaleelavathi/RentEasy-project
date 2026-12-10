
import { useEffect, useState } from "react";
import { CalendarDays, Check, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "./Bookings.css";

function Bookings() {
  const { currentUser } = useAuth();
  const [bookings, setBookings] = useState([]);

  const loadBookings = () => {
    const all = JSON.parse(localStorage.getItem("ownerBookings") || "[]");

    setBookings(
      all.filter(b => String(b.ownerId) === String(currentUser?.id))
    );
  };

  useEffect(() => {
    loadBookings();
  }, [currentUser?.id]);

  const updateStatus = (id, status) => {
    const all = JSON.parse(localStorage.getItem("ownerBookings") || "[]");

    const booking = all.find(
      b => String(b.id) === String(id) &&
           String(b.ownerId) === String(currentUser?.id)
    );

    if (!booking || booking.status !== "Pending") return;

    const updated = all.map(b =>
      String(b.id) === String(id)
        ? { ...b, status, updatedAt: new Date().toISOString() }
        : b
    );

    localStorage.setItem("ownerBookings", JSON.stringify(updated));

    if (status === "Approved") {
      const tenants = JSON.parse(localStorage.getItem("ownerTenants") || "[]");

      const alreadyAdded = tenants.some(
        t => String(t.bookingId) === String(booking.id)
      );

      if (!alreadyAdded) {
        tenants.push({
          id: Date.now(),
          bookingId: booking.id,
          ownerId: booking.ownerId,
          tenantId: booking.tenantId,
          name: booking.tenantName,
          email: booking.tenantEmail || "",
          phone: booking.tenantPhone || "",
          propertyId: booking.propertyId,
          propertyName: booking.propertyName,
          rent: Number(booking.amount || 0),
          status: "Active",
          joinedAt: new Date().toISOString()
        });

        localStorage.setItem("ownerTenants", JSON.stringify(tenants));
      }
    }

    const notifications = JSON.parse(
      localStorage.getItem("tenantNotifications") || "[]"
    );

    notifications.push({
      id: Date.now() + 1,
      tenantId: booking.tenantId,
      title: status === "Approved" ? "Booking Approved" : "Booking Rejected",
      message: status === "Approved"
        ? `Your request for ${booking.propertyName} was approved.`
        : `Your request for ${booking.propertyName} was rejected.`,
      date: new Date().toISOString(),
      read: false
    });

    localStorage.setItem(
      "tenantNotifications",
      JSON.stringify(notifications)
    );

    loadBookings();
  };

  return (
    <div className="bookings-page">
      <div className="bookings-heading">
        <h1>Booking Requests</h1>
        <p>Review and manage tenant booking requests.</p>
      </div>

      <div className="bookings-table-wrap">
        <table className="bookings-table">
          <thead>
            <tr>
              <th>Tenant</th>
              <th>Property</th>
              <th>Visit Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {bookings.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: "center", padding: 25 }}>
                  No booking requests available.
                </td>
              </tr>
            ) : bookings.map(booking => (
              <tr key={booking.id}>
                <td>{booking.tenantName || booking.tenant || "Tenant"}</td>
                <td>{booking.propertyName || booking.property || "Property"}</td>
                <td>
                  <CalendarDays size={14} />
                  {" "}{booking.date || booking.visitDate || "-"}
                </td>
                <td>
                  <span className={`booking-status ${(booking.status || "Pending").toLowerCase()}`}>
                    {booking.status || "Pending"}
                  </span>
                </td>
                <td>
                  {booking.status === "Pending" ? (
                    <div className="booking-actions">
                      <button onClick={() => updateStatus(booking.id, "Approved")}>
                        <Check size={15} /> Approve
                      </button>
                      <button onClick={() => updateStatus(booking.id, "Rejected")}>
                        <X size={15} /> Reject
                      </button>
                    </div>
                  ) : (
                    <span className="booking-completed">Updated</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Bookings;

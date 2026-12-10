
import {
  Building2,
  CheckCircle,
  CalendarDays,
  IndianRupee
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import "./Dashboard.css";

function Dashboard() {
  const { currentUser } = useAuth();

  // OWNER PROPERTIES
  const allProperties =
    JSON.parse(localStorage.getItem("ownerProperties")) || [];

  const properties = allProperties.filter(
    (property) => property.ownerId === currentUser?.id
  );

  const totalProperties = properties.length;

  const availableProperties = properties.filter(
    (property) =>
      (property.status || "Available").toLowerCase() === "available"
  ).length;

  const occupiedProperties = properties.filter(
    (property) => {
      const status = (property.status || "").toLowerCase();
      return status === "occupied" || status === "booked";
    }
  ).length;

  // OWNER BOOKINGS
  const allBookings =
    JSON.parse(localStorage.getItem("ownerBookings")) || [];

  const bookings = allBookings.filter(
    (booking) => booking.ownerId === currentUser?.id
  );

  const activeBookings = bookings.filter(
    (booking) => booking.status === "Approved"
  ).length;

  const pendingBookings = bookings.filter(
    (booking) => (booking.status || "Pending") === "Pending"
  ).length;

  // OWNER PAYMENTS
  const allPayments =
    JSON.parse(localStorage.getItem("ownerPayments")) || [];

  const payments = allPayments.filter(
    (payment) => payment.ownerId === currentUser?.id
  );

  const totalCollected = payments
    .filter((payment) => payment.status === "Paid")
    .reduce(
      (total, payment) => total + Number(payment.amount || 0),
      0
    );

  const monthlyRevenue = payments
    .filter((payment) => {
      if (payment.status !== "Paid" || !payment.date) return false;

      const paymentDate = new Date(payment.date);
      const today = new Date();

      return (
        !isNaN(paymentDate.getTime()) &&
        paymentDate.getMonth() === today.getMonth() &&
        paymentDate.getFullYear() === today.getFullYear()
      );
    })
    .reduce(
      (total, payment) => total + Number(payment.amount || 0),
      0
    );

  const pendingPayments = payments
    .filter((payment) => payment.status === "Pending")
    .reduce(
      (total, payment) => total + Number(payment.amount || 0),
      0
    );

  const stats = [
    {
      title: "Total Properties",
      value: totalProperties,
      icon: Building2
    },
    {
      title: "Available Properties",
      value: availableProperties,
      icon: CheckCircle
    },
    {
      title: "Active Bookings",
      value: activeBookings,
      icon: CalendarDays
    },
    {
      title: "Monthly Revenue",
      value: `₹${monthlyRevenue.toLocaleString("en-IN")}`,
      icon: IndianRupee
    }
  ];

  // RECENT PROPERTY ACTIVITY
  const recentProperties = [...properties]
    .reverse()
    .slice(0, 3);

  return (
    <div className="owner-dashboard">

      <div className="dashboard-welcome">
        <div>
          <h1>Welcome to RentEasy Ms/Mr. {currentUser?.name || "Owner"}!</h1>
          <p>Feel free to use the application and make your changes.</p>
        </div>

        <span className="dashboard-date">
          {new Date().toLocaleDateString("en-IN")}
        </span>
      </div>

      {/* DASHBOARD STATISTICS */}
      <div className="dashboard-stats">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div className="dashboard-stat-card" key={item.title}>
              <div className="dashboard-stat-icon">
                <Icon size={23} />
              </div>

              <p>{item.title}</p>
              <h2>{item.value}</h2>
            </div>
          );
        })}
      </div>

      <div className="dashboard-bottom">

        {/* RECENT ACTIVITY */}
        <div className="dashboard-panel">
          <h3>Recent Activity</h3>

          {recentProperties.length === 0 ? (
            <p>No properties added yet.</p>
          ) : (
            recentProperties.map((property) => (
              <div className="dashboard-activity" key={property.id}>
                <span className="activity-dot green" />

                <div>
                  <strong>
                    Property Added: {property.name || property.title}
                  </strong>

                  <p>
                    {property.location} - {property.status || "Available"}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* QUICK OVERVIEW */}
        <div className="dashboard-panel">
          <h3>Quick Overview</h3>

          <div className="dashboard-overview-row">
            <span>Occupied Properties</span>
            <strong>{occupiedProperties}</strong>
          </div>

          <div className="dashboard-overview-row">
            <span>Pending Bookings</span>
            <strong>{pendingBookings}</strong>
          </div>

          <div className="dashboard-overview-row">
            <span>Pending Payments</span>
            <strong>₹{pendingPayments.toLocaleString("en-IN")}</strong>
          </div>

          <div className="dashboard-overview-row">
            <span>Total Collected</span>
            <strong>₹{totalCollected.toLocaleString("en-IN")}</strong>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;

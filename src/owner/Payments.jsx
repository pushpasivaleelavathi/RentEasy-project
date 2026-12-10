
import { useEffect, useState } from "react";
import { IndianRupee, Download, Check, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "./Payments.css";

function Payments() {
  const { currentUser } = useAuth();
  const [payments, setPayments] = useState([]);

  const loadPayments = () => {
    const all = JSON.parse(localStorage.getItem("ownerPayments") || "[]");
    setPayments(all.filter(
      p => String(p.ownerId) === String(currentUser?.id)
    ));
  };

  useEffect(() => {
    loadPayments();
  }, [currentUser?.id]);

  const updatePayment = (id, status) => {
    const all = JSON.parse(localStorage.getItem("ownerPayments") || "[]");

    const payment = all.find(
      p => String(p.id) === String(id) &&
           String(p.ownerId) === String(currentUser?.id)
    );

    if (!payment || payment.status !== "Pending Verification") return;

    const updated = all.map(p =>
      String(p.id) === String(id)
        ? {
            ...p,
            status,
            verifiedAt: new Date().toISOString(),
            ownerNote: status === "Paid"
              ? "Payment verified by owner."
              : "Payment rejected by owner."
          }
        : p
    );

    localStorage.setItem("ownerPayments", JSON.stringify(updated));

    const notifications = JSON.parse(
      localStorage.getItem("tenantNotifications") || "[]"
    );

    notifications.push({
      id: Date.now(),
      tenantId: payment.tenantId,
      title: status === "Paid" ? "Payment Confirmed" : "Payment Rejected",
      message: `Your payment of ₹${payment.amount} for ${payment.propertyName} was ${status === "Paid" ? "confirmed" : "rejected"}.`,
      date: new Date().toISOString(),
      read: false
    });

    localStorage.setItem("tenantNotifications", JSON.stringify(notifications));
    loadPayments();
  };

  const totalCollected = payments
    .filter(p => p.status === "Paid")
    .reduce((sum, p) => sum + Number(p.amount || 0), 0);

  const pendingAmount = payments
    .filter(p => p.status === "Pending Verification")
    .reduce((sum, p) => sum + Number(p.amount || 0), 0);

  const downloadReceipt = (payment) => {
    if (payment.status !== "Paid") {
      alert("Receipt is available only after payment confirmation.");
      return;
    }

    const receipt = `RENTEASY PAYMENT RECEIPT

Tenant: ${payment.tenantName}
Property: ${payment.propertyName}
Amount: Rs. ${payment.amount}
Date: ${payment.date}
Transaction ID: ${payment.transactionId}
Status: ${payment.status}
Payment ID: ${payment.id}`;

    const blob = new Blob([receipt], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Receipt-${payment.id}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="payments-page">
      <div className="payments-heading">
        <h1>Payments & Rent</h1>
        <p>Verify tenant payments and track rental income.</p>
      </div>

      <div className="payment-summary">
        <div>
          <span>Total Collected</span>
          <h2><IndianRupee size={20} />{totalCollected.toLocaleString("en-IN")}</h2>
        </div>
        <div>
          <span>Pending Verification</span>
          <h2><IndianRupee size={20} />{pendingAmount.toLocaleString("en-IN")}</h2>
        </div>
      </div>

      <div className="payments-table-wrap">
        <table className="payments-table">
          <thead>
            <tr>
              <th>Tenant</th>
              <th>Property</th>
              <th>Amount</th>
              <th>Transaction ID</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {payments.length === 0 ? (
              <tr><td colSpan="6" style={{textAlign:"center",padding:25}}>No payment records available.</td></tr>
            ) : payments.map(payment => (
              <tr key={payment.id}>
                <td>{payment.tenantName || "Tenant"}</td>
                <td>{payment.propertyName || "Property"}</td>
                <td>₹{Number(payment.amount || 0).toLocaleString("en-IN")}</td>
                <td>{payment.transactionId || "-"}</td>
                <td>
                  <span className={`payment-status ${payment.status.toLowerCase().replaceAll(" ", "-")}`}>
                    {payment.status}
                  </span>
                </td>
                <td>
                  {payment.status === "Pending Verification" ? (
                    <div className="booking-actions">
                      <button onClick={() => updatePayment(payment.id, "Paid")}>
                        <Check size={15}/> Confirm
                      </button>
                      <button onClick={() => updatePayment(payment.id, "Rejected")}>
                        <X size={15}/> Reject
                      </button>
                    </div>
                  ) : (
                    <button className="receipt-button" onClick={() => downloadReceipt(payment)}>
                      <Download size={15}/> Receipt
                    </button>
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

export default Payments;


import { useEffect, useState } from "react";
import { IndianRupee, CreditCard, Send } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "./MyPayments.css";

function MyPayments() {
  const { currentUser } = useAuth();

  const [payments, setPayments] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState("");
  const [amount, setAmount] = useState("");
  const [transactionId, setTransactionId] = useState("");
  const [method, setMethod] = useState("UPI");
  const [message, setMessage] = useState("");

  const loadData = () => {
    const allPayments = JSON.parse(localStorage.getItem("ownerPayments") || "[]");
    const allBookings = JSON.parse(localStorage.getItem("ownerBookings") || "[]");

    setPayments(allPayments.filter(
      p => String(p.tenantId) === String(currentUser?.id)
    ));

    setBookings(allBookings.filter(
      b => String(b.tenantId) === String(currentUser?.id) &&
           b.status === "Approved"
    ));
  };

  useEffect(() => {
    loadData();
  }, [currentUser?.id]);

  const submitPayment = (e) => {
    e.preventDefault();

    const booking = bookings.find(
      b => String(b.id) === String(selectedBooking)
    );

    if (!booking || !amount || !transactionId.trim()) {
      setMessage("Please fill all payment details.");
      return;
    }

    if (Number(amount) <= 0) {
      setMessage("Enter a valid payment amount.");
      return;
    }

    const allPayments = JSON.parse(localStorage.getItem("ownerPayments") || "[]");

    const duplicate = allPayments.some(
      p => p.transactionId === transactionId.trim()
    );

    if (duplicate) {
      setMessage("This transaction ID has already been submitted.");
      return;
    }

    const payment = {
      id: Date.now(),
      ownerId: booking.ownerId,
      tenantId: currentUser.id,
      tenantName: currentUser.name,
      propertyId: booking.propertyId,
      propertyName: booking.propertyName,
      amount: Number(amount),
      transactionId: transactionId.trim(),
      method,
      date: new Date().toISOString(),
      status: "Pending Verification"
    };

    localStorage.setItem(
      "ownerPayments",
      JSON.stringify([...allPayments, payment])
    );

    const notifications = JSON.parse(
      localStorage.getItem("ownerNotifications") || "[]"
    );

    notifications.push({
      id: Date.now() + 1,
      ownerId: booking.ownerId,
      title: "New Payment Submitted",
      message: `${currentUser.name} submitted ₹${amount} for ${booking.propertyName}.`,
      date: new Date().toISOString(),
      read: false
    });

    localStorage.setItem("ownerNotifications", JSON.stringify(notifications));

    setAmount("");
    setTransactionId("");
    setSelectedBooking("");
    setMessage("Payment submitted. Waiting for owner verification.");

    loadData();
  };

  const totalPaid = payments
    .filter(p => p.status === "Paid")
    .reduce((sum, p) => sum + Number(p.amount || 0), 0);

  const pending = payments
    .filter(p => p.status === "Pending Verification")
    .reduce((sum, p) => sum + Number(p.amount || 0), 0);

  return (
    <div className="tenant-payments-page">
      <div className="tenant-payments-heading">
        <h2>My Payments</h2>
        <p>Submit rent payments and track verification.</p>
      </div>

      <div className="tenant-payment-summary">
        <div>
          <IndianRupee />
          <p>Total Paid</p>
          <h3>₹{totalPaid.toLocaleString("en-IN")}</h3>
        </div>
        <div>
          <CreditCard />
          <p>Waiting for Verification</p>
          <h3>₹{pending.toLocaleString("en-IN")}</h3>
        </div>
      </div>

      
<form onSubmit={submitPayment} className="tenant-payment-form">

  <div className="payment-form-heading">
    <div className="payment-form-icon">
      <CreditCard size={22} />
    </div>
    <div>
      <h3>Submit Rent Payment</h3>
      <p>Enter your payment details for owner verification.</p>
    </div>
  </div>

  <div className="payment-form-fields">

    <div className="payment-form-group">
      <label>Select Property</label>
      <select
        value={selectedBooking}
        onChange={e => {
          setSelectedBooking(e.target.value);
          const b = bookings.find(x => String(x.id) === e.target.value);
          if (b) setAmount(String(b.amount || ""));
        }}
        required
      >
        <option value="">Select rented property</option>
        {bookings.map(b => (
          <option key={b.id} value={b.id}>
            {b.propertyName}
          </option>
        ))}
      </select>
    </div>

    <div className="payment-form-group">
      <label>Amount Paid (₹)</label>
      <input
        type="number"
        min="1"
        placeholder="Enter amount"
        value={amount}
        onChange={e => setAmount(e.target.value)}
        required
      />
    </div>

    <div className="payment-form-group">
      <label>Payment Method</label>
      <select value={method} onChange={e => setMethod(e.target.value)}>
        <option value="UPI">UPI</option>
        <option value="Bank Transfer">Bank Transfer</option>
        <option value="Cash">Cash</option>
        <option value="Other">Other</option>
      </select>
    </div>

    <div className="payment-form-group">
      <label>Transaction ID / Payment Reference</label>
      <input
        type="text"
        placeholder="Enter transaction ID"
        value={transactionId}
        onChange={e => setTransactionId(e.target.value)}
        required
      />
    </div>

  </div>

  <button type="submit" className="payment-submit-btn">
    <Send size={17} />
    Submit Payment
  </button>

  {message && (
    <p className="payment-form-message">{message}</p>
  )}

</form>


      <div className="tenant-payment-table-wrap">
        <h3>Payment History</h3>

        <table className="tenant-payment-table">
          <thead>
            <tr>
              <th>Property</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Transaction ID</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {payments.map(payment => (
              <tr key={payment.id}>
                <td>{payment.propertyName}</td>
                <td>₹{Number(payment.amount).toLocaleString("en-IN")}</td>
                <td>{new Date(payment.date).toLocaleDateString()}</td>
                <td>{payment.transactionId}</td>
                <td>
                  <span className={`tenant-payment-status ${
                    payment.status.toLowerCase().replaceAll(" ", "-")
                  }`}>
                    {payment.status}
                  </span>
                  {payment.ownerNote && <p>{payment.ownerNote}</p>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {payments.length === 0 && <p className="tenant-no-payments">No payment records available.</p>}
      </div>
    </div>
  );
}

export default MyPayments;

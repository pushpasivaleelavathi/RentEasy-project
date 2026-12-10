
import { useState } from "react";
import { ArrowLeft, MapPin, BedDouble, Bath, Maximize, UserRound, MessageCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "./PropertyDetails.css";
import { Star } from "lucide-react";

function PropertyDetails({ property, onBack }) {
  const { currentUser } = useAuth();
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [reviewMessage, setReviewMessage] = useState("");

  if (!property) return null;

  const contactOwner = () => {
    if (!property.ownerId) {
      setMessage("Owner information is unavailable.");
      return;
    }

    const messages = JSON.parse(localStorage.getItem("sharedMessages") || "[]");

    messages.push({
      id: Date.now(),
      ownerId: property.ownerId,
      tenantId: currentUser?.id,
      tenantName: currentUser?.name,
      ownerName: property.ownerName || "Owner",
      propertyId: property.id,
      propertyName: property.name || property.title,
      senderId: currentUser?.id,
      senderRole: "tenant",
      message: `Hello, I am interested in your property: ${property.name || property.title}. Please contact me.`,
      date: new Date().toISOString(),
      read: false
    });

    localStorage.setItem("sharedMessages", JSON.stringify(messages));
    setMessage("Message sent to the owner!");
  };

  const requestBooking = () => {
    const allBookings = JSON.parse(localStorage.getItem("ownerBookings") || "[]");

    const alreadyRequested = allBookings.some(b =>
      b.propertyId === property.id &&
      b.tenantId === currentUser?.id &&
      b.status === "Pending"
    );

    if (alreadyRequested) {
      setMessage("You already have a pending request for this property.");
      return;
    }

    const booking = {
      id: Date.now(),
      ownerId: property.ownerId,
      tenantId: currentUser?.id,
      tenantName: currentUser?.name,
      tenantEmail: currentUser?.email,
      tenantPhone: currentUser?.phone,
      propertyId: property.id,
      propertyName: property.name || property.title,
      date: new Date().toISOString().slice(0, 10),
      amount: Number(property.rent || 0),
      status: "Pending"
    };

    localStorage.setItem("ownerBookings", JSON.stringify([...allBookings, booking]));

    const notifications = JSON.parse(localStorage.getItem("ownerNotifications") || "[]");
    notifications.push({
      id: Date.now() + 1,
      ownerId: property.ownerId,
      tenantId: currentUser?.id,
      title: "New Booking Request",
      message: `${currentUser?.name} requested ${property.name || property.title}`,
      date: new Date().toISOString(),
      read: false
    });
    localStorage.setItem("ownerNotifications", JSON.stringify(notifications));

    const tenantNotifications = JSON.parse(localStorage.getItem("tenantNotifications") || "[]");
    tenantNotifications.push({
      id: Date.now() + 2,
      tenantId: currentUser?.id,
      title: "Booking Request Sent",
      message: `Your request for ${property.name || property.title} is pending.`,
      date: new Date().toISOString(),
      read: false
    });
    localStorage.setItem("tenantNotifications", JSON.stringify(tenantNotifications));

    setMessage("Booking request sent successfully!");
  };

  const submitReview = () => {
  const bookings = JSON.parse(
    localStorage.getItem("ownerBookings") || "[]"
  );

  const approved = bookings.some(b =>
    String(b.propertyId) === String(property.id) &&
    String(b.tenantId) === String(currentUser?.id) &&
    b.status === "Approved"
  );

  if (!approved) {
    setReviewMessage("Only approved tenants can review this property.");
    return;
  }

  if (!reviewText.trim()) {
    setReviewMessage("Please enter your review.");
    return;
  }

  const allReviews = JSON.parse(
    localStorage.getItem("tenantReviews") || "[]"
  );

  const alreadyReviewed = allReviews.some(r =>
    String(r.propertyId) === String(property.id) &&
    String(r.tenantId) === String(currentUser?.id)
  );

  if (alreadyReviewed) {
    setReviewMessage("You have already reviewed this property.");
    return;
  }

  allReviews.push({
    id: Date.now(),
    ownerId: property.ownerId,
    tenantId: currentUser.id,
    tenantName: currentUser.name,
    propertyId: property.id,
    propertyName: property.name || property.title,
    rating: Number(rating),
    comment: reviewText.trim(),
    date: new Date().toISOString()
  });

  localStorage.setItem("tenantReviews", JSON.stringify(allReviews));

  const notifications = JSON.parse(
    localStorage.getItem("ownerNotifications") || "[]"
  );

  notifications.push({
    id: Date.now() + 1,
    ownerId: property.ownerId,
    title: "New Property Review",
    message: `${currentUser.name} reviewed ${property.name || property.title}.`,
    date: new Date().toISOString(),
    read: false
  });

  localStorage.setItem("ownerNotifications", JSON.stringify(notifications));

  setReviewText("");
  setReviewMessage("Review submitted successfully!");
};

  return (
    <div className="property-details-page">
      <button className="details-back" onClick={onBack}>
        <ArrowLeft size={18} /> Back to Properties
      </button>

      <div className="details-card">
        {property.image ? (
          <img className="details-image" src={property.image} alt="Property" />
        ) : (
          <div className="details-no-image">🏠</div>
        )}

        <div className="details-content">
          <span className="details-status">Available</span>
          <h2>{property.name || property.title}</h2>
          <p className="details-location"><MapPin size={17} /> {property.location}</p>

          <h2 className="details-price">
            ₹{Number(property.rent || 0).toLocaleString("en-IN")}
            <small> / month</small>
          </h2>

          <div className="details-features">
            {property.bedrooms != null && (
              <div><BedDouble /><span>{property.bedrooms} Bedrooms</span></div>
            )}
            {property.bathrooms != null && (
              <div><Bath /><span>{property.bathrooms} Bathrooms</span></div>
            )}
            {property.area != null && (
              <div><Maximize /><span>{property.area} sq.ft.</span></div>
            )}
          </div>

          <h3>Property Information</h3>
          <p><strong>Property Type:</strong> {property.type || "Not specified"}</p>
          <p><strong>Purpose:</strong> {property.purpose || "Rent"}</p>
          <p><strong>Owner:</strong> {property.ownerName || "Property Owner"}</p>

          <h3>Description</h3>
          <p className="details-description">
            {property.description || "No description provided by the owner."}
          </p>

          <div className="details-owner">
            <UserRound size={20} />
            <div>
              <strong>{property.ownerName || "Property Owner"}</strong>
              <p>Property Owner</p>
            </div>
          </div>

          {message && <p className="details-message">{message}</p>}

          <div className="details-actions">
            <button onClick={contactOwner}><MessageCircle size={17} /> Contact Owner</button>
            <button onClick={requestBooking}>Request Booking</button>
          </div>
          <div className="property-review-section">
            <h3>Write a Review</h3>
            <p>Share your experience with this property.</p>

            <div style={{ display: "flex", gap: 8, margin: "15px 0" }}>
              {[1, 2, 3, 4, 5].map(value => (
                <Star
                  key={value}
                  size={25}
                  color="#edb64d"
                  fill={value <= rating ? "#edb64d" : "none"}
                  onClick={() => setRating(value)}
                  style={{ cursor: "pointer" }}
                />
              ))}
            </div>

            <textarea
              placeholder="Write your experience..."
              value={reviewText}
              onChange={e => setReviewText(e.target.value)}
            />

            <button onClick={submitReview}>Submit Review</button>

            {reviewMessage && <p>{reviewMessage}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PropertyDetails;

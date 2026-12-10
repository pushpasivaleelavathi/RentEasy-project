
import { useEffect, useState } from "react";
import { Star, MessageSquare } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "./Reviews.css";

function Reviews() {
  const { currentUser } = useAuth();
  const [reviews, setReviews] = useState([]);

  const loadReviews = () => {
    const all = JSON.parse(localStorage.getItem("tenantReviews") || "[]");

    setReviews(all.filter(
      r => String(r.ownerId) === String(currentUser?.id)
    ));
  };

  useEffect(() => {
    loadReviews();

    const interval = setInterval(loadReviews, 1000);
    window.addEventListener("storage", loadReviews);

    return () => {
      clearInterval(interval);
      window.removeEventListener("storage", loadReviews);
    };
  }, [currentUser?.id]);

  const average = reviews.length
    ? reviews.reduce((sum, r) => sum + Number(r.rating), 0) / reviews.length
    : 0;

  return (
    <div className="reviews-page">
      <div className="reviews-heading">
        <h1>Tenant Reviews</h1>
        <p>Feedback and ratings submitted by your tenants.</p>
      </div>

      <div className="reviews-summary">
        <h2>{average.toFixed(1)} / 5</h2>
        <div className="review-stars">{"★".repeat(Math.round(average))}{"☆".repeat(5 - Math.round(average))}</div>
        <p>{reviews.length} verified review(s)</p>
      </div>

      <div className="reviews-list">
        {reviews.slice().reverse().map(review => (
          <div className="review-card" key={review.id}>
            <div className="review-user">
              <span className="review-avatar">
                <MessageSquare size={19}/>
              </span>
              <div>
                <h3>{review.tenantName}</h3>
                <p>{review.propertyName}</p>
              </div>
            </div>

            <div className="review-rating">
              {Array.from({ length: 5 }, (_, index) => (
                <Star
                  key={index}
                  size={16}
                  fill={index < review.rating ? "#edb64d" : "none"}
                  color="#edb64d"
                />
              ))}
            </div>

            <p className="review-comment">{review.comment}</p>
            <small>{new Date(review.date).toLocaleDateString()}</small>
          </div>
        ))}

        {reviews.length === 0 && (
          <p>No tenant reviews submitted yet.</p>
        )}
      </div>
    </div>
  );
}

export default Reviews;


import { useEffect, useState } from "react";
import { Heart, Trash2, MapPin } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "./SavedProperties.css";

function SavedProperties() {
  const { currentUser } = useAuth();
  const [saved, setSaved] = useState([]);

  const storageKey = `tenantSaved_${currentUser?.id}`;

  useEffect(() => {
    setSaved(JSON.parse(localStorage.getItem(storageKey) || "[]"));
  }, [storageKey]);

  const removeSaved = (id) => {
    const updated = saved.filter(p => p.id !== id);
    setSaved(updated);
    localStorage.setItem(storageKey, JSON.stringify(updated));
  };

  return (
    <div className="saved-page">
      <div className="saved-heading">
        <div>
          <h2>Saved Properties</h2>
          <p>Your favourite properties in one place.</p>
        </div>
        <span><Heart size={16} /> {saved.length} Saved</span>
      </div>

      <div className="saved-grid">
        {saved.map(property => (
          <div className="saved-card" key={property.id}>
            {property.image
              ? <img src={property.image} alt={property.name || property.title} />
              : <div className="saved-no-image">🏠</div>}
            <div className="saved-card-info">
              <h3>{property.name || property.title}</h3>
              <p><MapPin size={15} /> {property.location}</p>
              <strong>₹{Number(property.rent || 0).toLocaleString("en-IN")} / month</strong>
              <button onClick={() => removeSaved(property.id)}>
                <Trash2 size={16} /> Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {saved.length === 0 && (
        <div className="saved-empty">
          <Heart size={38} />
          <h3>No saved properties</h3>
          <p>Save properties from Browse Properties to see them here.</p>
        </div>
      )}
    </div>
  );
}

export default SavedProperties;

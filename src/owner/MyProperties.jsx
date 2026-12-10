import { useState } from "react";
import {
  MapPin,
  BedDouble,
  Bath,
  IndianRupee,
  Pencil,
  Trash2, 
  Maximize,
  Building2,
  X
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import "./Myproperties.css";

const MyProperties = () => {
  const { currentUser } = useAuth();

  const [properties, setProperties] = useState(() => {
    const allProperties =
      JSON.parse(localStorage.getItem("ownerProperties")) || [];

    return allProperties.filter(
      (property) => property.ownerId === currentUser?.id
    );
  });

  const [editingProperty, setEditingProperty] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    type: "",
    location: "",
    rent: "",
    bedrooms: "",
    bathrooms: "",
    area: "",
    description: ""
  });

  // DELETE PROPERTY
  const deleteProperty = (id) => {
    if (!window.confirm("Are you sure you want to delete this property?")) {
      return;
    }

    const allProperties =
      JSON.parse(localStorage.getItem("ownerProperties")) || [];

    const updatedProperties = allProperties.filter(
      (property) => property.id !== id
    );

    localStorage.setItem(
      "ownerProperties",
      JSON.stringify(updatedProperties)
    );

    setProperties(
      updatedProperties.filter(
        (property) => property.ownerId === currentUser?.id
      )
    );
  };

  // OPEN EDIT FORM
  const handleEdit = (property) => {
    setEditingProperty(property);

    setFormData({
      title: property.name || property.title || "",
      type: property.type || "",
      location: property.location || "",
      rent: property.rent || "",
      bedrooms: property.bedrooms || "",
      bathrooms: property.bathrooms || "",
      area: property.area || "",
      description: property.description || ""
    });
  };

  // INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // SAVE EDITED PROPERTY
  const saveChanges = (e) => {
    e.preventDefault();

    if (
      !formData.title.trim() ||
      !formData.type ||
      !formData.location.trim() ||
      !formData.rent
    ) {
      alert("Please fill all required fields!");
      return;
    }

    const allProperties =
      JSON.parse(localStorage.getItem("ownerProperties")) || [];

    const updatedProperties = allProperties.map((property) =>
      property.id === editingProperty.id
        ? {
            ...property,
            name: formData.title,
            title: formData.title,
            type: formData.type,
            location: formData.location,
            rent: Number(formData.rent),
            bedrooms: Number(formData.bedrooms),
            bathrooms: Number(formData.bathrooms),
            area: Number(formData.area),
            description: formData.description
          }
        : property
    );

    localStorage.setItem(
      "ownerProperties",
      JSON.stringify(updatedProperties)
    );

    setProperties(
      updatedProperties.filter(
        (property) => property.ownerId === currentUser?.id
      )
    );

    setEditingProperty(null);
    alert("Property updated successfully!");
  };

  return (
    <div className="properties-page">

      <div className="properties-heading">
        <div>
          <h2>My Properties</h2>
          <p>All Available properties displayed here.</p>
        </div>
      </div>

      {properties.length === 0 ? (
        <div className="empty-properties">
          <Building2 size={45} />
          <h3>No Properties Added Yet</h3>
          <p>Your added properties will appear here.</p>
        </div>
      ) : (
        <div
          className="properties-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: "22px"
          }}
        >
          {properties.map((property) => (
            <div className="property-card" key={property.id}>

              {property.image && (
                <img
                  src={property.image}
                  alt={property.name || property.title}
                  className="property-image"
                />
              )}

              <div className="property-details">

                <div className="property-type">
                  {property.type}
                </div>

                <h3>{property.name || property.title}</h3>

                <p className="property-location">
                  <MapPin size={16} />
                  {property.location}
                </p>

                <div className="property-features">
                  <span>
                    <BedDouble size={16} />
                    {property.bedrooms} Beds
                  </span>

                  <span>
                    <Bath size={16} />
                    {property.bathrooms} Baths
                  </span>

                  <span>
                    <Maximize size={16} />
                    {property.area} sqft
                  </span>
                </div>

                <div className="property-card-footer">
                  <h3>
                    <IndianRupee size={17} />
                    {Number(property.rent).toLocaleString("en-IN")}
                    <small> / month</small>
                  </h3>

                  <span>{property.status || "Available"}</span>
                </div>

                <div className="property-actions">
                  <button
                    className="edit-property"
                    onClick={() => handleEdit(property)}
                  >
                    <Pencil size={15} />
                    Edit
                  </button>

                  <button
                    className="delete-property"
                    onClick={() => deleteProperty(property.id)}
                  >
                    <Trash2 size={15} />
                    Delete
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>
      )}

      {/* EDIT FORM MODAL */}
      {editingProperty && (
        <div
          onClick={() => setEditingProperty(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0, 0, 0, 0.55)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "15px",
            zIndex: 1000
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#ffffff",
              width: "100%",
              maxWidth: "520px",
              maxHeight: "90vh",
              overflowY: "auto",
              borderRadius: "14px",
              padding: "24px",
              boxShadow: "0 10px 35px rgba(0,0,0,0.2)"
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "20px"
              }}
            >
              <div>
                <h2 style={{ margin: 0, color: "#29234d" }}>
                  Edit Property
                </h2>
                <p style={{ margin: "5px 0 0", color: "#777", fontSize: "13px" }}>
                  Update your property details
                </p>
              </div>

              <button
                type="button"
                onClick={() => setEditingProperty(null)}
                style={{
                  border: "none",
                  background: "#f1f1f5",
                  borderRadius: "50%",
                  width: "32px",
                  height: "32px",
                  cursor: "pointer"
                }}
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={saveChanges}>

              <div style={editFieldStyle}>
                <label style={editLabelStyle}>Property Title *</label>
                <input
                  style={editInputStyle}
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div style={editFieldStyle}>
                <label style={editLabelStyle}>Property Type *</label>
                <select
                  style={editInputStyle}
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Type</option>
                  <option value="Apartment">Apartment</option>
                  <option value="House">House</option>
                  <option value="Villa">Villa</option>
                  <option value="PG">PG</option>
                  <option value="Room">Room</option>
                  <option value="Commercial">Commercial</option>
                </select>
              </div>

              <div style={editFieldStyle}>
                <label style={editLabelStyle}>Location *</label>
                <input
                  style={editInputStyle}
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  required
                />
              </div>

              <div style={editGridStyle}>
                <div style={editFieldStyle}>
                  <label style={editLabelStyle}>Monthly Rent *</label>
                  <input
                    style={editInputStyle}
                    type="number"
                    min="1"
                    name="rent"
                    value={formData.rent}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div style={editFieldStyle}>
                  <label style={editLabelStyle}>Bedrooms</label>
                  <input
                    style={editInputStyle}
                    type="number"
                    min="0"
                    name="bedrooms"
                    value={formData.bedrooms}
                    onChange={handleChange}
                  />
                </div>

                <div style={editFieldStyle}>
                  <label style={editLabelStyle}>Bathrooms</label>
                  <input
                    style={editInputStyle}
                    type="number"
                    min="0"
                    name="bathrooms"
                    value={formData.bathrooms}
                    onChange={handleChange}
                  />
                </div>

                <div style={editFieldStyle}>
                  <label style={editLabelStyle}>Area (sqft)</label>
                  <input
                    style={editInputStyle}
                    type="number"
                    min="0"
                    name="area"
                    value={formData.area}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div style={editFieldStyle}>
                <label style={editLabelStyle}>Description</label>
                <textarea
                  style={{
                    ...editInputStyle,
                    minHeight: "75px",
                    resize: "vertical"
                  }}
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                />
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: "10px",
                  marginTop: "20px"
                }}
              >
                <button
                  type="button"
                  onClick={() => setEditingProperty(null)}
                  style={{
                    padding: "10px 18px",
                    border: "1px solid #ddd",
                    borderRadius: "7px",
                    background: "#fff",
                    cursor: "pointer",
                    fontWeight: "600"
                  }}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  style={{
                    padding: "10px 20px",
                    border: "none",
                    borderRadius: "7px",
                    background: "#6c4ce4",
                    color: "#fff",
                    cursor: "pointer",
                    fontWeight: "600"
                  }}
                >
                  Save Changes
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};

const editFieldStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "6px",
  marginBottom: "14px"
};

const editLabelStyle = {
  fontSize: "13px",
  fontWeight: "600",
  color: "#444"
};

const editInputStyle = {
  width: "100%",
  boxSizing: "border-box",
  padding: "10px 12px",
  border: "1px solid #d7d5e0",
  borderRadius: "7px",
  outline: "none",
  fontSize: "14px",
  background: "#fff"
};

const editGridStyle = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "12px"
};

export default MyProperties;

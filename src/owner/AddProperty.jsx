
import { useState } from "react";
import { PlusCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import "./AddProperty.css";

function AddProperty() {
  const { currentUser } = useAuth();

  const initialForm = {
    title: "",
    type: "",
    location: "",
    rent: "",
    bedrooms: "",
    bathrooms: "",
    area: "",
    description: "",
    image: ""
  };

  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      return;
    }

    // Firestore document size limit is 1 MiB.
    // Keep image small because it is stored as a data URL.
    if (file.size > 700 * 1024) {
      alert("Please select an image smaller than 700 KB.");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setForm((previous) => ({
        ...previous,
        image: reader.result
      }));
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!currentUser?.id) {
      alert("Please login again.");
      return;
    }

    try {
      setLoading(true);

      const newProperty = {
        ...form,
        ownerId: currentUser.id,
        ownerName: currentUser.name || "",
        name: form.title,
        rent: Number(form.rent),
        bedrooms: Number(form.bedrooms || 0),
        bathrooms: Number(form.bathrooms || 0),
        area: Number(form.area || 0),
        status: "Available",
        createdAt: serverTimestamp()
      };

      const docRef = await addDoc(
        collection(db, "users", currentUser.id, "ownerProperties"),
        newProperty
      );

      // Keep a local copy temporarily for existing components
      // that still read from LocalStorage.
      const oldProperties = JSON.parse(
        localStorage.getItem("ownerProperties") || "[]"
      );

      localStorage.setItem(
        "ownerProperties",
        JSON.stringify([
          ...oldProperties,
          {
            ...newProperty,
            id: docRef.id,
            createdAt: new Date().toISOString()
          }
        ])
      );

      alert("Property added successfully!");

      setForm(initialForm);
    } catch (error) {
      console.error("Add Property Error:", error);
      alert("Unable to add property: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-property-page">
      <div className="add-property-heading">
        <h1>Add New Property</h1>
        <p>Enter your property details to list it for rent.</p>
      </div>

      <form className="add-property-form" onSubmit={handleSubmit}>
        <h3>Basic Information</h3>

        <div className="add-property-grid">
          <div className="add-field">
            <label>Property Title *</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Enter property name"
              required
            />
          </div>

          <div className="add-field">
            <label>Property Type *</label>
            <select
              name="type"
              value={form.type}
              onChange={handleChange}
              required
            >
              <option value="">Select type</option>
              <option>Apartment</option>
              <option>Independent House</option>
              <option>Villa</option>
              <option>Room</option>
              <option>PG</option>
            </select>
          </div>

          <div className="add-field">
            <label>Location *</label>
            <input
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="Area, City"
              required
            />
          </div>

          <div className="add-field">
            <label>Monthly Rent (₹) *</label>
            <input
              type="number"
              min="1"
              name="rent"
              value={form.rent}
              onChange={handleChange}
              placeholder="Enter rent"
              required
            />
          </div>

          <div className="add-field">
            <label>Bedrooms</label>
            <input
              type="number"
              min="0"
              name="bedrooms"
              value={form.bedrooms}
              onChange={handleChange}
              placeholder="Number of bedrooms"
            />
          </div>

          <div className="add-field">
            <label>Bathrooms</label>
            <input
              type="number"
              min="0"
              name="bathrooms"
              value={form.bathrooms}
              onChange={handleChange}
              placeholder="Number of bathrooms"
            />
          </div>

          <div className="add-field">
            <label>Area (sq.ft.)</label>
            <input
              type="number"
              min="0"
              name="area"
              value={form.area}
              onChange={handleChange}
              placeholder="Property area"
            />
          </div>

          <div className="add-field full-field">
            <label>Property Image *</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              required={!form.image}
            />

            {form.image && (
              <div style={{ marginTop: "12px" }}>
                <img
                  src={form.image}
                  alt="Property preview"
                  style={{
                    width: "180px",
                    height: "110px",
                    objectFit: "cover",
                    borderRadius: "8px",
                    border: "1px solid #ccc"
                  }}
                />
              </div>
            )}
          </div>

          <div className="add-field full-field">
            <label>Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Describe your property..."
            />
          </div>
        </div>

        <button
          className="add-property-submit"
          type="submit"
          disabled={loading}
        >
          <PlusCircle size={18} />
          {loading ? "Saving..." : "Add Property"}
        </button>
      </form>
    </div>
  );
}

export default AddProperty;

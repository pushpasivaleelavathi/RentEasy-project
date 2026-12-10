
import { useEffect, useState } from "react";
import { Search, Heart, MapPin, SlidersHorizontal, Eye } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "./BrowseProperties.css";

function BrowseProperties({ onViewProperty }) {
  const { currentUser } = useAuth();

  const [properties, setProperties] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [purpose, setPurpose] = useState("All");
  const [minBudget, setMinBudget] = useState("");
  const [maxBudget, setMaxBudget] = useState("");
  const [sort, setSort] = useState("Latest");
  const [saved, setSaved] = useState([]);

  useEffect(() => {
    const all = JSON.parse(localStorage.getItem("ownerProperties") || "[]");
    setProperties(all.filter(p =>
      (p.status || "Available").toLowerCase() === "available"
    ));

    setSaved(JSON.parse(
      localStorage.getItem(`tenantSaved_${currentUser?.id}`) || "[]"
    ));
  }, [currentUser?.id]);

  const categories = ["All", "Residential", "PG & Hostel", "Commercial", "Land"];

  const getCategory = (type = "") => {
    const t = type.toLowerCase();

    if (t.includes("pg") || t.includes("hostel") || t.includes("shared")) return "PG & Hostel";
    if (t.includes("shop") || t.includes("office") || t.includes("commercial") || t.includes("showroom")) return "Commercial";
    if (t.includes("land") || t.includes("plot")) return "Land";

    return "Residential";
  };

  const filtered = properties.filter(p => {
    const type = (p.type || "").toLowerCase();
    const text = `${p.name || p.title || ""} ${p.location || ""} ${p.type || ""}`.toLowerCase();
    const rent = Number(p.rent || 0);
    const propertyPurpose = (p.purpose || "Rent").toLowerCase();

    return (
      text.includes(search.toLowerCase()) &&
      (category === "All" || getCategory(p.type) === category) &&
      (purpose === "All" || propertyPurpose === purpose.toLowerCase()) &&
      (!minBudget || rent >= Number(minBudget)) &&
      (!maxBudget || rent <= Number(maxBudget)) &&
      (p.status || "Available").toLowerCase() === "available"
    );
  }).sort((a, b) => {
    if (sort === "Price Low to High") return Number(a.rent) - Number(b.rent);
    if (sort === "Price High to Low") return Number(b.rent) - Number(a.rent);
    return Number(b.id || 0) - Number(a.id || 0);
  });

  const toggleSave = (property) => {
    const exists = saved.some(p => p.id === property.id);
    const updated = exists
      ? saved.filter(p => p.id !== property.id)
      : [...saved, property];

    setSaved(updated);
    localStorage.setItem(`tenantSaved_${currentUser?.id}`, JSON.stringify(updated));
  };

  return (
    <div className="browse-page">
      <div className="browse-heading">
        <div>
          <h2>Find Your Perfect Property</h2>
          <p>Explore homes, PGs, shops, offices and land.</p>
        </div>
        <span>{filtered.length} Properties Found</span>
      </div>

      <div className="browse-search">
        <Search size={20} />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search by property name or location..."
        />
      </div>

      <div className="browse-filters">
        <div className="filter-title">
          <SlidersHorizontal size={19} />
          <strong>Filters</strong>
        </div>

        <div className="filter-grid">
          <label>
            Property Category
            <select value={category} onChange={e => setCategory(e.target.value)}>
              {categories.map(c => <option key={c}>{c}</option>)}
            </select>
          </label>

          <label>
            Purpose
            <select value={purpose} onChange={e => setPurpose(e.target.value)}>
              <option>All</option>
              <option>Rent</option>
              <option>Lease</option>
            </select>
          </label>

          <label>
            Minimum Budget
            <input type="number" min="0" value={minBudget}
              onChange={e => setMinBudget(e.target.value)} placeholder="₹ Minimum" />
          </label>

          <label>
            Maximum Budget
            <input type="number" min="0" value={maxBudget}
              onChange={e => setMaxBudget(e.target.value)} placeholder="₹ Maximum" />
          </label>

          <label>
            Sort By
            <select value={sort} onChange={e => setSort(e.target.value)}>
              <option>Latest</option>
              <option>Price Low to High</option>
              <option>Price High to Low</option>
            </select>
          </label>

          <button className="clear-filters" onClick={() => {
            setSearch("");
            setCategory("All");
            setPurpose("All");
            setMinBudget("");
            setMaxBudget("");
            setSort("Latest");
          }}>
            Clear Filters
          </button>
        </div>
      </div>

      <div className="browse-results">
        {filtered.map(property => {
          const isSaved = saved.some(p => p.id === property.id);

          return (
            <div className="browse-property-card" key={property.id}>
              <div className="browse-image-wrap">
                {property.image ? (
                  <img src={property.image} alt={property.name || property.title} />
                ) : (
                  <div className="browse-no-image">🏠</div>
                )}
                <span className="available-label">Available</span>
                <button className={`save-property ${isSaved ? "saved" : ""}`}
                  onClick={() => toggleSave(property)} title="Save property">
                  <Heart size={19} fill={isSaved ? "currentColor" : "none"} />
                </button>
              </div>

              <div className="browse-card-body">
                <span className="property-category-label">{getCategory(property.type)}</span>
                <h3>{property.name || property.title || "Property"}</h3>
                <p className="browse-location"><MapPin size={15} /> {property.location}</p>
                <div className="browse-card-bottom">
                  <strong>₹{Number(property.rent || 0).toLocaleString("en-IN")} <small>/ month</small></strong>
                  <button onClick={() => onViewProperty?.(property)}>
                    <Eye size={16} /> View
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="browse-empty">
          <Search size={35} />
          <h3>No properties found</h3>
          <p>Try changing your search or filters.</p>
        </div>
      )}
    </div>
  );
}

export default BrowseProperties;


import { useEffect, useState } from "react";
import { Search, UserRound, Mail, Phone } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "./Tenants.css";

function Tenants() {
  const { currentUser } = useAuth();
  const [search, setSearch] = useState("");
  const [tenants, setTenants] = useState([]);

  const loadTenants = () => {
    const all = JSON.parse(localStorage.getItem("ownerTenants") || "[]");

    setTenants(
      all.filter(t =>
        String(t.ownerId) === String(currentUser?.id)
      )
    );
  };

  useEffect(() => {
    loadTenants();
  }, [currentUser?.id]);

  const filtered = tenants.filter(tenant =>
    (tenant.name || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="tenants-page">
      <div className="tenants-heading">
        <div>
          <h1>My Tenants</h1>
          <p>View and manage your approved tenants.</p>
        </div>

        <div className="tenant-search">
          <Search size={17} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search tenant..."
          />
        </div>
      </div>

      <div className="tenants-grid">
        {filtered.map(tenant => (
          <div className="tenant-card" key={tenant.id}>
            <div className="tenant-avatar">
              <UserRound size={25} />
            </div>

            <h3>{tenant.name || "Tenant"}</h3>

            <span className="tenant-status active">
              {tenant.status}
            </span>

            <p><Mail size={15} /> {tenant.email || "Not provided"}</p>
            <p><Phone size={15} /> {tenant.phone || "Not provided"}</p>

            <div className="tenant-property">
              <small>Rented Property</small>
              <strong>{tenant.propertyName}</strong>
              <small>Monthly Rent</small>
              <strong>₹{Number(tenant.rent || 0).toLocaleString("en-IN")}</strong>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <p>No approved tenants found.</p>
        )}
      </div>
    </div>
  );
}

export default Tenants;

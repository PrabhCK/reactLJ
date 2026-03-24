import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PropertyCard from "../components/PropertyCard";
import { getTenantUnits } from "../services/tenantApi";
import { getUnitImage } from "../utils/propertyMedia";

export default function TenantSearchPage() {
  const navigate = useNavigate();
  const [units, setUnits] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getTenantUnits()
      .then((response) =>
        setUnits(
          (response ?? []).map((item) => ({
            ...item,
            imgUrl: getUnitImage(item.unitProfileType),
          }))
        )
      )
      .catch(() => setError("Failed to load tenant search results."));
  }, []);

  return (
    <section className="content-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Tenant Module</p>
          <h2>Tenant Search</h2>
        </div>
      </div>
      {error ? <div className="error-box">{error}</div> : null}
      <div className="card-grid">
        {units.map((unit, index) => (
          <PropertyCard
            key={unit.unitProfileId ?? index}
            unit={unit}
            onClick={(selected) =>
              navigate(`/tenant/unit/${selected.unitProfileId ?? selected.id}`, {
                state: { unit: selected, fromSearch: true },
              })
            }
          />
        ))}
      </div>
    </section>
  );
}

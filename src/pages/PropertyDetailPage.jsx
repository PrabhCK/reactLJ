import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { Alert, Button, Stack, Tab, Tabs, Typography } from "@mui/material";
import { PropertyDialog } from "../components/OwnerPropertyDialogs";
import { UnitProfileDialog } from "../components/UnitActionDialogs";
import {
  getPropertyDetail,
  getResidentialPropertyDetail,
  getUnitListsForProperty,
  getUnitListsForResidentialProperty,
} from "../services/propertyApi";
import { getUnitImage } from "../utils/propertyMedia";

export default function PropertyDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  const [property, setProperty] = useState(location.state?.propertyData ?? null);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("");
  const [editOpen, setEditOpen] = useState(false);
  const [unitOpen, setUnitOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadProperty() {
      try {
        const category = location.state?.propertyType ?? property?.propertiesCategory ?? property?.category;
        const response =
          category === "Residential"
            ? await getResidentialPropertyDetail(id)
            : await getPropertyDetail(id);

        if (!cancelled) {
          setProperty(response);
        }
      } catch {
        if (!cancelled) {
          setError("Failed to load property details.");
        }
      }
    }

    loadProperty();
    return () => {
      cancelled = true;
    };
  }, [id]);

  useEffect(() => {
    if (!property?.propertyId) {
      return;
    }

    const category = property.propertiesCategory ?? property.category;
    const loader =
      category === "Residential"
        ? getUnitListsForResidentialProperty(property.propertyId)
        : getUnitListsForProperty(property.propertyId);

    loader
      .then((response) => {
        const nextUnits = response?.unitProfile ?? response ?? [];
        setProperty((current) => ({ ...current, unitProfile: nextUnits }));
        const groupedKeys = Object.keys(groupUnits(nextUnits));
        setActiveTab((current) => current || groupedKeys[0] || "");
      })
      .catch(() => {});
  }, [property?.propertyId]);

  const groupedUnits = useMemo(() => groupUnits(property?.unitProfile ?? []), [property]);
  const unitTypes = Object.keys(groupedUnits);

  function openUnit(unit) {
    navigate(`/property/unit/${unit.unitProfileId}`, { state: { unit } });
  }

  return (
    <section className="content-section detail-shell">
      <Button variant="text" size="small" onClick={() => navigate(-1)} sx={{ justifySelf: "start" }}>
        Back
      </Button>

      {property ? (
        <>
          <div className="detail-hero">
            <div className="detail-copy">
              <p className="eyebrow">Property Module</p>
              <Typography variant="h5">{property.propertyName}</Typography>
              <Typography variant="body2" color="text.secondary">
                {formatAddress(property.address)}
              </Typography>
            </div>
            <Stack direction="row" spacing={1} className="detail-actions">
              <Button variant="outlined" size="small" onClick={() => setEditOpen(true)}>Edit</Button>
              <Button variant="contained" size="small" onClick={() => setUnitOpen(true)}>Add Unit Profile</Button>
            </Stack>
          </div>

          <div className="detail-grid">
            <div className="detail-card">
              <span>Category</span>
              <strong>{property.propertiesCategory ?? property.category ?? "-"}</strong>
            </div>
            <div className="detail-card">
              <span>Property Id</span>
              <strong>{property.propertyId ?? "-"}</strong>
            </div>
          </div>

          <div className="table-shell">
            <Typography variant="subtitle1">Unit Details</Typography>
            {unitTypes.length ? (
              <>
                <Tabs value={activeTab} onChange={(_, value) => setActiveTab(value)} sx={{ mb: 2 }}>
                  {unitTypes.map((type) => <Tab key={type} value={type} label={type} />)}
                </Tabs>

                <div className="card-grid">
                  {(groupedUnits[activeTab] ?? []).map((unit) => (
                    <article
                      key={unit.unitProfileId}
                      className="property-card"
                      onClick={() => openUnit({ ...unit, imgUrl: getUnitImage(unit.unitProfileType) })}
                    >
                      <div className="img-wrapper">
                        <img
                          src={`/assets/img/${getUnitImage(unit.unitProfileType)}`}
                          alt={unit.unitName}
                        />
                        <div className="img-overlay" />
                      </div>
                      <div className="property-content">
                        <h3>{unit.unitName}</h3>
                        <p>{unit.unitStatus}</p>
                        <span className="inline-action">Open Unit</span>
                      </div>
                    </article>
                  ))}
                </div>
              </>
            ) : (
              <Alert severity="info">No Unit Available !!</Alert>
            )}
          </div>
        </>
      ) : (
        <Alert severity="info">Loading property details...</Alert>
      )}

      {error ? <Alert severity="error">{error}</Alert> : null}
      <PropertyDialog open={editOpen} onClose={() => setEditOpen(false)} onSaved={() => setEditOpen(false)} initialData={property} />
      <UnitProfileDialog open={unitOpen} onClose={() => setUnitOpen(false)} onSaved={() => setUnitOpen(false)} propertyData={property} />
    </section>
  );
}

function groupUnits(units) {
  return units.reduce((acc, unit) => {
    const key = unit.unitProfileType ?? "Other";
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(unit);
    return acc;
  }, {});
}

function formatAddress(address) {
  if (!address) {
    return "-";
  }

  return [
    address.buildingName,
    address.addressLine1,
    address.landMark,
    address.roadName,
    address.street,
    address.area,
    address.state,
    address.country,
    address.zipcode,
  ]
    .filter(Boolean)
    .join(", ");
}

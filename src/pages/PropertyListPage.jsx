import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Alert, Box, Button, Stack, Tab, Tabs, Typography } from "@mui/material";
import { OwnerDialog, PropertyDialog } from "../components/OwnerPropertyDialogs";
import PropertyCard from "../components/PropertyCard";
import { useSearchContext } from "../context/SearchContext";
import {
  getProperties,
  getResidentialProperties,
} from "../services/propertyApi";
import { getPropertyImage, getUnitImage } from "../utils/propertyMedia";

const propertyTypes = ["Residential", "Small Commercial", "Large Commercial"];

export default function PropertyListPage() {
  const navigate = useNavigate();
  const { propertySearchState } = useSearchContext();
  const [allResults, setAllResults] = useState([]);
  const [selectedType, setSelectedType] = useState("Residential");
  const [error, setError] = useState("");
  const [ownerOpen, setOwnerOpen] = useState(false);
  const [propertyOpen, setPropertyOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        setError("");

        if (propertySearchState.hasSearched) {
          const normalized = normalizeResults(
            propertySearchState.results,
            propertySearchState.type
          );
          if (!cancelled) {
            setAllResults(normalized);
          }
          return;
        }

        const response =
          propertySearchState.propType === "Residential"
            ? await getResidentialProperties()
            : await getProperties();

        const raw = response?.propertyVOList ?? response ?? [];
        if (!cancelled) {
          setAllResults(normalizeResults(raw, "Property"));
        }
      } catch {
        if (!cancelled) {
          setError("Failed to load properties.");
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [propertySearchState]);

  const visibleResults = useMemo(() => {
    if (propertySearchState.hasSearched) {
      return allResults;
    }

    return allResults.filter((item) => item.propertiesCategory?.includes(selectedType));
  }, [allResults, propertySearchState.hasSearched, selectedType]);

  function openCard(item) {
    if (propertySearchState.type === "Unit") {
      navigate(`/property/unit/${item.unitProfileId ?? item.id}`, { state: { unit: item } });
      return;
    }
    navigate(`/property/property-details/${item.propertyId ?? item.id}`, {
      state: {
        propertyData: item,
        propertyType: item.propertiesCategory ?? item.category,
      },
    });
  }

  return (
    <section className="content-section">
      <Box className="toolbar-row">
        <div />
        <Stack direction="row" spacing={1}>
          <Button variant="outlined" size="small" onClick={() => setOwnerOpen(true)}>
            Add Owner/Leaser
          </Button>
          <Button variant="contained" size="small" onClick={() => setPropertyOpen(true)}>
            Add Property
          </Button>
        </Stack>
      </Box>

      {!propertySearchState.hasSearched ? (
        <>
          <Typography variant="h6" sx={{ mb: 1.5 }}>Property List</Typography>
          <Tabs value={selectedType} onChange={(_, value) => setSelectedType(value)} sx={{ mb: 2 }}>
            {propertyTypes.map((type) => <Tab key={type} value={type} label={type} />)}
          </Tabs>
        </>
      ) : (
        <Typography variant="h6" sx={{ mb: 1.5 }}>Search Results : {propertySearchState.type}</Typography>
      )}

      {error ? <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert> : null}

      {visibleResults.length ? (
        <div className="card-grid">
          {visibleResults.map((item, index) => (
            <PropertyCard
              key={item.propertyId ?? item.unitProfileId ?? index}
              unit={item}
              onClick={openCard}
              actionLabel={propertySearchState.type === "Unit" ? "Open Unit" : "Open Property"}
            />
          ))}
        </div>
      ) : (
        <Alert severity="info">No data found.</Alert>
      )}
      <OwnerDialog open={ownerOpen} onClose={() => setOwnerOpen(false)} onSaved={() => setOwnerOpen(false)} />
      <PropertyDialog open={propertyOpen} onClose={() => setPropertyOpen(false)} onSaved={() => setPropertyOpen(false)} />
    </section>
  );
}

function normalizeResults(items, type) {
  return (items ?? []).map((item) => {
    if (type === "Unit") {
      return {
        ...item,
        imgUrl: getUnitImage(item.unitProfileType),
        unitName: item.unitName,
        areaOfUnit: item.address?.addressLine1 ?? item.areaOfUnit ?? "",
        maxRent: item.maxRent ?? "",
        unitProfileSubType: item.unitProfileSubType ?? "",
      };
    }

    return {
      ...item,
      unitName: item.propertyName,
      areaOfUnit: item.address?.addressLine1 ?? "",
      maxRent: item.propertiesCategory ?? item.category ?? "",
      unitProfileSubType: "",
      imgUrl: getPropertyImage(item.propertiesCategory ?? item.category),
    };
  });
}

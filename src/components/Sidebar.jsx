import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getCustomerCategories, getCustomerLocations } from "../services/customerApi";
import {
  filterProperties,
  filterResidentialUnits,
  filterUnitProfiles,
} from "../services/propertyApi";
import { useSearchContext } from "../context/SearchContext";

const occupancyStates = ["Occupied", "Vacant", "Under Maintenance", "Under Construction"];

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { setPropertySearchState, clearPropertySearchState } = useSearchContext();
  const showSidebar =
    location.pathname.startsWith("/property") || location.pathname.startsWith("/tenant");

  const [searchValue, setSearchValue] = useState("Property");
  const [locations, setLocations] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedLocations, setSelectedLocations] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedSubCategories, setSelectedSubCategories] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [selectedStatus, setSelectedStatus] = useState([]);
  const [lockedCategory, setLockedCategory] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!showSidebar) {
      return;
    }

    Promise.all([getCustomerLocations(), getCustomerCategories()])
      .then(([locationResponse, categoryResponse]) => {
        setLocations(locationResponse ?? []);
        setCategories(categoryResponse ?? []);
      })
      .catch(() => {
        setLocations([]);
        setCategories([]);
      });
  }, [showSidebar]);

  const subCategories = useMemo(
    () =>
      categories.flatMap((category) =>
        (category.subCategories ?? []).map((subCategory) => ({
          name: subCategory.name,
          value: subCategory.value,
          group: category.value,
        }))
      ),
    [categories]
  );

  const visibleSubCategories = useMemo(() => {
    if (!selectedCategory) {
      return subCategories;
    }
    return subCategories.filter((item) => item.group === selectedCategory);
  }, [selectedCategory, subCategories]);

  if (!showSidebar) {
    return null;
  }

  function toggleArrayValue(value, current, setter) {
    setter(current.includes(value) ? current.filter((item) => item !== value) : [...current, value]);
  }

  function resetFilters() {
    setSearchValue("Property");
    setSelectedLocations([]);
    setSelectedCategory("");
    setSelectedSubCategories([]);
    setSearchText("");
    setSelectedStatus([]);
    setLockedCategory(null);
    setError("");
    clearPropertySearchState();
    navigate("/property");
  }

  function onSelectionChange(name) {
    const next = selectedSubCategories.includes(name)
      ? selectedSubCategories.filter((item) => item !== name)
      : [...selectedSubCategories, name];
    const clicked = subCategories.find((item) => item.name === name);
    const group = clicked?.group ?? null;

    if (next.length === 0) {
      setLockedCategory(null);
      setSelectedCategory("");
      setSelectedSubCategories([]);
      return;
    }

    setLockedCategory(group);
    setSelectedCategory(group);
    setSelectedSubCategories(
      next.filter((itemName) => subCategories.find((item) => item.name === itemName)?.group === group)
    );
  }

  async function runSearch() {
    if (selectedLocations.length === 0 || selectedSubCategories.length === 0) {
      setError("Area and category are required.");
      return;
    }

    const payload = {
      propertyId: 0,
      category: selectedCategory,
      unitProfile: searchValue === "Unit" ? [...selectedSubCategories] : null,
      custodianId: 0,
      location: selectedLocations,
      searchText,
      column: searchValue === "Unit" ? "unitName" : "propertyName",
      value: searchValue === "Unit" ? "unit" : "Property",
      joinTableName: "propertyId",
      unitStatus: selectedStatus,
      operation: "LIKE",
      minRent: 0,
      maxRent: 0,
      typeOfBusiness: null,
      propertyName: "",
    };

    try {
      setLoading(true);
      setError("");
      const results =
        searchValue === "Unit"
          ? selectedCategory === "Residential"
            ? await filterResidentialUnits(payload)
            : await filterUnitProfiles(payload)
          : await filterProperties(payload);

      setPropertySearchState({
        results,
        type: searchValue,
        hasSearched: true,
        location: selectedLocations,
        propType: selectedCategory,
        searchValue,
        subCategory: selectedSubCategories,
      });
      navigate("/property");
    } catch {
      setError("Search failed. Check backend availability or request payload.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <aside className="sidebar filter-sidebar">
      <div className="sidebar-head">
        <p className="eyebrow">Filters</p>
        <h2>Search Panel</h2>
      </div>

      <div className="sidebar-section">
        <div className="radio-row">
          <label>
            <input
              type="radio"
              name="searchType"
              checked={searchValue === "Property"}
              onChange={() => setSearchValue("Property")}
            />
            <span>Property</span>
          </label>
          <label>
            <input
              type="radio"
              name="searchType"
              checked={searchValue === "Unit"}
              onChange={() => setSearchValue("Unit")}
            />
            <span>Unit</span>
          </label>
        </div>
      </div>

      <div className="sidebar-section">
        <label className="sidebar-label">Area</label>
        <div className="sidebar-chip-list">
          {locations.map((item) => (
            <button
              key={item}
              type="button"
              className={`mini-chip ${selectedLocations.includes(item) ? "active" : ""}`}
              onClick={() => toggleArrayValue(item, selectedLocations, setSelectedLocations)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="sidebar-section">
        <label className="sidebar-label">Category</label>
        <select
          value={selectedCategory}
          onChange={(event) => {
            setSelectedCategory(event.target.value);
            setSelectedSubCategories([]);
            setLockedCategory(event.target.value || null);
          }}
        >
          <option value="">Select Category</option>
          {categories.map((item) => (
            <option key={item.value} value={item.value}>
              {item.name ?? item.value}
            </option>
          ))}
        </select>
        {visibleSubCategories.length ? (
          <div className="sidebar-chip-list compact">
            {visibleSubCategories.map((item) => (
              <button
                key={item.name}
                type="button"
                className={`mini-chip ${selectedSubCategories.includes(item.name) ? "active" : ""}`}
                disabled={lockedCategory !== null && item.group !== lockedCategory}
                onClick={() => onSelectionChange(item.name)}
              >
                {item.value}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <div className="sidebar-section">
        <label className="sidebar-label">Search</label>
        <input
          type="text"
          placeholder="Enter to Search"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
      </div>

      <div className="sidebar-section">
        <label className="sidebar-label">Occupancy State</label>
        <div className="check-list">
          {occupancyStates.map((item) => (
            <label key={item} className="check-row">
              <input
                type="checkbox"
                checked={selectedStatus.includes(item)}
                onChange={() => toggleArrayValue(item, selectedStatus, setSelectedStatus)}
              />
              <span>{item}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="sidebar-actions">
        <button type="button" className="btn btn-ghost" onClick={resetFilters}>
          Reset
        </button>
        <button type="button" className="btn btn-primary" onClick={runSearch} disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </div>
      {error ? <div className="error-box">{error}</div> : null}
    </aside>
  );
}

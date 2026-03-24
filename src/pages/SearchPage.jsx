import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Pagination from "../components/Pagination";
import PropertyCard from "../components/PropertyCard";
import {
  getCustomerCategories,
  getCustomerLocations,
  searchCustomerUnits,
} from "../services/customerApi";
import { getUnitImage } from "../utils/propertyMedia";

const ITEMS_PER_PAGE = 8;

export default function SearchPage() {
  const navigate = useNavigate();
  const [locations, setLocations] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedLocations, setSelectedLocations] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedSubTypes, setSelectedSubTypes] = useState([]);
  const [results, setResults] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    Promise.all([getCustomerLocations(), getCustomerCategories()])
      .then(([locationResponse, categoryResponse]) => {
        setLocations(locationResponse ?? []);
        setCategories(categoryResponse ?? []);
      })
      .catch(() => {
        setError("Failed to load search filters from the configured backend URLs.");
      });
  }, []);

  const groupedSubCategories = useMemo(() => {
    const category = categories.find((item) => item.value === selectedCategory);
    return category?.subCategories ?? [];
  }, [categories, selectedCategory]);

  const totalPages = Math.ceil(results.length / ITEMS_PER_PAGE);
  const paginatedResults = results.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  function toggleMultiValue(value, current, setter) {
    setter(current.includes(value) ? current.filter((item) => item !== value) : [...current, value]);
    setPage(1);
  }

  async function handleSearch(event) {
    event.preventDefault();
    setSubmitted(true);
    setError("");

    if (selectedLocations.length === 0 || !selectedCategory) {
      return;
    }

    const payload = {
      propertyId: 0,
      category: selectedCategory,
      unitProfile: selectedSubTypes.length ? selectedSubTypes : groupedSubCategories.map((item) => item.name),
      propertyName: "",
      custodianId: 0,
      location: selectedLocations,
      searchText: "",
      column: "unitName",
      value: "unit",
      joinTableName: "propertyId",
      unitStatus: ["Vacant"],
      operation: "LIKE",
      typeOfBusiness: [],
      minRent: 0,
      maxRent: 0,
    };

    try {
      setLoading(true);
      const response = await searchCustomerUnits(payload);
      const normalized = (response ?? []).map((item) => ({
        ...item,
        imgUrl: getUnitImage(item.unitProfileType),
      }));
      setResults(normalized);
      setPage(1);
    } catch {
      setError("Search request failed. Check backend availability or CORS policy.");
      setResults([]);
    } finally {
      setLoading(false);
    }
  }

  function handleReset() {
    setSelectedLocations([]);
    setSelectedCategory("");
    setSelectedSubTypes([]);
    setResults([]);
    setSubmitted(false);
    setError("");
    setPage(1);
  }

  function openUnit(unit) {
    navigate(`/user/unit/${unit.unitProfileId ?? unit.id}`, {
      state: { unit, propType: selectedCategory },
    });
  }

  function applyQuickFilter(label) {
    setSelectedCategory("Residential");
    setSelectedSubTypes([label]);
    setSubmitted(true);
  }

  return (
    <div className="page-shell user-page-shell">
      <section className="search-banner user-search-banner">
        <div className="search-panel user-search-panel">
          <p className="eyebrow">Customer Module</p>
          <h1>Search available units the same way as the Angular application user page.</h1>
          <p className="section-copy user-banner-copy">
            Results are loaded from the existing customer search APIs and opened in the same unit details flow.
          </p>
          <form className="user-search-form" onSubmit={handleSearch}>
            <div className="user-search-row">
              <div className="field user-field">
                <label>
                  Area <small className="required-mark">*</small>
                </label>
                <div className="chip-grid user-chip-grid">
                  {locations.map((location) => (
                    <button
                      type="button"
                      key={location}
                      className={`chip ${selectedLocations.includes(location) ? "active" : ""}`}
                      onClick={() => toggleMultiValue(location, selectedLocations, setSelectedLocations)}
                    >
                      {location}
                    </button>
                  ))}
                </div>
                {submitted && selectedLocations.length === 0 ? (
                  <small className="error-copy">Area is required.</small>
                ) : null}
              </div>

              <div className="field user-field">
                <label>
                  Category <small className="required-mark">*</small>
                </label>
                <div className="select-row">
                  <select
                    value={selectedCategory}
                    onChange={(event) => {
                      setSelectedCategory(event.target.value);
                      setSelectedSubTypes([]);
                    }}
                  >
                    <option value="">Select Category</option>
                    {categories.map((category) => (
                      <option key={category.value} value={category.value}>
                        {category.name ?? category.value}
                      </option>
                    ))}
                  </select>
                </div>
                {groupedSubCategories.length > 0 ? (
                  <div className="chip-grid compact user-subtype-grid">
                    {groupedSubCategories.map((subCategory) => (
                      <button
                        type="button"
                        key={subCategory.name}
                        className={`chip ${selectedSubTypes.includes(subCategory.name) ? "active" : ""}`}
                        onClick={() =>
                          toggleMultiValue(subCategory.name, selectedSubTypes, setSelectedSubTypes)
                        }
                      >
                        {subCategory.value}
                      </button>
                    ))}
                  </div>
                ) : null}
                {submitted && !selectedCategory ? (
                  <small className="error-copy">Category is required.</small>
                ) : null}
              </div>

              <div className="action-row user-action-row">
                <button className="btn btn-warning" type="submit" disabled={loading}>
                  {loading ? "Searching..." : "Search"}
                </button>
                <button className="btn btn-primary" type="button" onClick={handleReset}>
                  Reset
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      <section className="content-section user-results-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Results</p>
            <h2>{results.length ? `${results.length} units found` : "Search results"}</h2>
          </div>
          <p className="section-copy">Angular-style customer browsing with the current React components.</p>
        </div>
        {error ? <div className="error-box">{error}</div> : null}
        {results.length > 0 ? (
          <>
            <div className="card-grid user-card-grid">
              {paginatedResults.map((unit) => (
                <PropertyCard key={unit.unitProfileId ?? unit.id} unit={unit} onClick={openUnit} />
              ))}
            </div>
            <Pagination page={page} totalPages={totalPages} onChange={setPage} />
          </>
        ) : (
          <div className="empty-state">No items to display. Search to view available units.</div>
        )}
      </section>

      <section className="content-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Filter By</p>
            <h2>Residential shortcuts</h2>
          </div>
        </div>
        <div className="card-grid quick-grid">
          {["2 BHK", "3 BHK", "4 BHK"].map((label) => (
            <article key={label} className="property-card quick-card" onClick={() => applyQuickFilter(label)}>
              <div className="img-wrapper">
                <img src="/assets/img/resendential.jpeg" alt={label} />
                <div className="img-overlay" />
              </div>
              <div className="property-content centered">
                <h3>{label}</h3>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

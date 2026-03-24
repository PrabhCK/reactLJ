import { useEffect, useState } from "react";
import { Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import { SearchProvider } from "./context/SearchContext";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import UserPage from "./pages/UserPage";
import PropertyDashboardPage from "./pages/PropertyDashboardPage";
import PropertyDetailPage from "./pages/PropertyDetailPage";
import PropertyListPage from "./pages/PropertyListPage";
import PropertyUnitDetailsPage from "./pages/PropertyUnitDetailsPage";
import EmployeeListPage from "./pages/EmployeeListPage";
import TenantSearchPage from "./pages/TenantSearchPage";
import TenantProfilePage from "./pages/TenantProfilePage";
import TenantListPage from "./pages/TenantListPage";
import TenantUnitProfilesPage from "./pages/TenantUnitProfilesPage";
import EntityListPage from "./pages/EntityListPage";
import { getEnquiries } from "./services/propertyApi";

function AppLayout({ isAuthenticated, onLogout }) {
  const location = useLocation();
  const showSidebar =
    location.pathname.startsWith("/property") || location.pathname.startsWith("/tenant");

  return (
    <div className="app-frame">
      <Header isAuthenticated={isAuthenticated} onLogout={onLogout} />
      <div className={`workspace ${showSidebar ? "has-sidebar" : "no-sidebar"}`}>
        {showSidebar ? <Sidebar /> : null}
        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function SimpleLayout({ isAuthenticated, onLogout }) {
  return (
    <div className="app-frame">
      <Header isAuthenticated={isAuthenticated} onLogout={onLogout} />
      <div className="workspace no-sidebar">
        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function ProtectedRoute({ isAuthenticated }) {
  return isAuthenticated ? <Outlet /> : <Navigate to="/auth/login" replace />;
}

function RemoteListPage({ loader, title, eyebrow, primaryField, secondaryField }) {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    loader().then((response) => setItems(response ?? [])).catch(() => setError(`Failed to load ${title}.`));
  }, [loader, title]);

  return (
    <EntityListPage
      title={title}
      eyebrow={eyebrow}
      items={items}
      error={error}
      renderItem={(item) => (
        <>
          <span>{item[secondaryField] ?? "-"}</span>
          <strong>{item[primaryField] ?? "-"}</strong>
        </>
      )}
    />
  );
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    setIsAuthenticated(Boolean(localStorage.getItem("accessToken")));
  }, []);

  function handleLogin(token) {
    localStorage.setItem("accessToken", token);
    setIsAuthenticated(true);
  }

  function handleLogout() {
    localStorage.removeItem("accessToken");
    setIsAuthenticated(false);
  }

  return (
    <SearchProvider>
      <Routes>
        <Route element={<SimpleLayout isAuthenticated={isAuthenticated} onLogout={handleLogout} />}>
          <Route path="/" element={<Navigate to="/user" replace />} />
          <Route path="/user" element={<UserPage />} />
          <Route path="/user/unit/:id" element={<PropertyUnitDetailsPage />} />
        </Route>

        <Route element={<ProtectedRoute isAuthenticated={isAuthenticated} />}>
          <Route element={<AppLayout isAuthenticated={isAuthenticated} onLogout={handleLogout} />}>
            <Route path="/property" element={<PropertyListPage />} />
            <Route path="/property/dashboard" element={<PropertyDashboardPage />} />
            <Route path="/property/property-details/:id" element={<PropertyDetailPage />} />
            <Route
              path="/property/enquiries"
              element={
                <RemoteListPage
                  loader={getEnquiries}
                  title="Enquiries"
                  eyebrow="Property Module"
                  primaryField="enquiryId"
                  secondaryField="unitProfileId"
                />
              }
            />
            <Route path="/property/employee" element={<EmployeeListPage />} />
            <Route path="/property/tenent" element={<TenantListPage />} />
            <Route path="/property/unit/:id" element={<PropertyUnitDetailsPage />} />
            <Route path="/tenant" element={<TenantUnitProfilesPage />} />
            <Route path="/tenant/search" element={<TenantSearchPage />} />
            <Route path="/tenant/my-profile" element={<TenantProfilePage />} />
            <Route path="/tenant/unit/:id" element={<TenantUnitProfilesPage fromSearch />} />
          </Route>
        </Route>

        <Route path="/auth/login" element={<LoginPage onLogin={handleLogin} />} />
        <Route path="/auth/register" element={<RegisterPage />} />
        <Route path="/auth/forgot-password" element={<ForgotPasswordPage />} />
      </Routes>
    </SearchProvider>
  );
}

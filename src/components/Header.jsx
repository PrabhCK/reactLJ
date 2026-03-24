import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";

export default function Header({ isAuthenticated, onLogout }) {
  const navigate = useNavigate();
  const location = useLocation();
  const isAuthRoute = location.pathname.startsWith("/auth");
  const isPropertyRoute = location.pathname.startsWith("/property");
  const isTenantRoute = location.pathname.startsWith("/tenant");

  if (isAuthRoute) {
    return null;
  }

  const navItems = isPropertyRoute
    ? [
        { to: "/property/dashboard", label: "Dashboard" },
        { to: "/property", label: "Properties" },
        { to: "/property/enquiries", label: "Enquiries" },
        { to: "/property/employee", label: "Employees" },
        { to: "/property/tenent", label: "Tenent" },
      ]
    : isTenantRoute
      ? [
          { to: "/tenant", label: "Unit Profile" },
          { to: "/tenant/search", label: "Search" },
          { to: "/tenant/my-profile", label: "My Profile" },
        ]
      : [
          { to: "/user", label: "Search" },
        ];

  return (
    <header className="topbar">
      <div className="brand-wrap">
        <Link to="/" className="brand">
          <img src="/assets/logo.jpeg" alt="Leasing Junction" />
          <span>
            Leasing
            <br />
            Junction
          </span>
        </Link>
      </div>

      <nav className="topnav-links">
        {navItems.map((item) => (
          <NavLink key={item.to} to={item.to}>
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="topbar-actions">
        {isAuthenticated ? (
          <button className="btn btn-secondary" onClick={onLogout}>
            Logout
          </button>
        ) : (
          <button className="btn btn-primary" onClick={() => navigate("/auth/login")}>
            Login
          </button>
        )}
      </div>
    </header>
  );
}

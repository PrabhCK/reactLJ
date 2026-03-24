import { useEffect, useState } from "react";
import EntityListPage from "./EntityListPage";
import { getTenantProfile } from "../services/tenantApi";

export default function TenantProfilePage() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getTenantProfile().then((response) => setItems(response ?? [])).catch(() => {
      setError("Failed to load tenant profile data.");
    });
  }, []);

  return (
    <EntityListPage
      eyebrow="Tenant Module"
      title="My Profile"
      items={items}
      error={error}
      renderItem={(item) => (
        <>
          <span>{item.unitName ?? item.propertyName ?? "Profile"}</span>
          <strong>{item.tenantName ?? item.unitNumber ?? "-"}</strong>
        </>
      )}
    />
  );
}

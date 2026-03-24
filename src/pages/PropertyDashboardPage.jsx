import { useEffect, useState } from "react";
import { getDashboardData } from "../services/propertyApi";

export default function PropertyDashboardPage() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getDashboardData().then(setData).catch(() => setError("Failed to load dashboard data."));
  }, []);

  const cards = [
    ["Active Properties", data?.numberOfProperties],
    ["Occupied Units", data?.numberOfOccupiedUnits],
    ["Small Commercial", data?.noOfSmallCommercial],
    ["Large Commercial", data?.noOfLargeCommercial],
    ["Residential", data?.noOfResidential],
    ["Vacant Residential", data?.noOfVacantResUnits],
    ["Under Maintenance", data?.underMaintenance],
    ["Under Construction", data?.underConstruction],
    ["Pending Tasks", data?.pendingTasks],
    ["Active Leases", data?.endOfLeaseThisMonth],
    ["Staff Count", data?.totalNoOfStaff],
    ["Tenancy Count", data?.tenancySummary?.tenancyCount],
  ];

  return (
    <section className="content-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Property Module</p>
          <h2>Dashboard</h2>
        </div>
      </div>
      {error ? <div className="error-box">{error}</div> : null}
      <div className="detail-grid">
        {cards.map(([label, value]) => (
          <div key={label} className="detail-card">
            <span>{label}</span>
            <strong>{value ?? "-"}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}

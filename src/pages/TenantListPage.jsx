import { useEffect, useState } from "react";
import { Alert, Button, Table, TableBody, TableCell, TableHead, TableRow } from "@mui/material";
import { TenantDialog } from "../components/PeopleDialogs";
import { getTenants } from "../services/propertyApi";

export default function TenantListPage() {
  const [tenants, setTenants] = useState([]);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);

  function loadTenants() {
    getTenants().then((response) => setTenants(response ?? [])).catch(() => {
      setError("Failed to load tenants.");
    });
  }

  useEffect(() => {
    loadTenants();
  }, []);

  return (
    <section className="content-section">
      <div className="toolbar-row">
        <div />
        <Button variant="contained" size="small" onClick={() => setOpen(true)}>Add Tenant</Button>
      </div>
      {error ? <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert> : null}
      <div className="table-shell">
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Tenant Name</TableCell>
              <TableCell>Sponsor Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Phone No</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {tenants.length ? (
              tenants.map((item, index) => (
                <TableRow key={item.tenantId ?? index}>
                  <TableCell>{item.tenantName ?? "-"}</TableCell>
                  <TableCell>{item.sponsorName ?? "-"}</TableCell>
                  <TableCell>{item.email ?? "-"}</TableCell>
                  <TableCell>{item.telePhone ?? item.mobileNumber ?? "-"}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} className="table-empty">No data available !!</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <TenantDialog open={open} onClose={() => setOpen(false)} onSaved={() => { setOpen(false); loadTenants(); }} />
    </section>
  );
}

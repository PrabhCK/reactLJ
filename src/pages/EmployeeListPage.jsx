import { useEffect, useState } from "react";
import { Alert, Button, Table, TableBody, TableCell, TableHead, TableRow } from "@mui/material";
import { EmployeeDialog } from "../components/PeopleDialogs";
import { getEmployees } from "../services/propertyApi";

export default function EmployeeListPage() {
  const [employees, setEmployees] = useState([]);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  function loadEmployees() {
    getEmployees().then((response) => setEmployees(response ?? [])).catch(() => {
      setError("Failed to load employees.");
    });
  }

  useEffect(() => {
    loadEmployees();
  }, []);

  return (
    <section className="content-section">
      <div className="toolbar-row">
        <div />
        <Button variant="contained" size="small" onClick={() => { setEditing(null); setOpen(true); }}>Add Employee</Button>
      </div>
      {error ? <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert> : null}
      <div className="table-shell">
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Phone No</TableCell>
              <TableCell>Designation</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {employees.length ? (
              employees.map((item, index) => (
                <TableRow key={item.employeeId ?? index}>
                  <TableCell>{item.employeeFirstName} {item.employeeLastName}</TableCell>
                  <TableCell>{item.email ?? "-"}</TableCell>
                  <TableCell>{item.mobile ?? "-"}</TableCell>
                  <TableCell>{item.designation ?? "-"}</TableCell>
                  <TableCell><Button variant="text" size="small" onClick={() => { setEditing(item); setOpen(true); }}>Edit</Button></TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="table-empty">No data available !!</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <EmployeeDialog open={open} onClose={() => setOpen(false)} onSaved={() => { setOpen(false); loadEmployees(); }} initialData={editing} />
    </section>
  );
}

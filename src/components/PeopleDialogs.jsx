import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  TextField,
} from "@mui/material";
import { useState } from "react";
import { addEmployee, addTenant, updateEmployee } from "../services/propertyApi";

function BaseDialog({ open, onClose, title, children, actions, maxWidth = "md" }) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth={maxWidth}>
      <DialogTitle>{title}</DialogTitle>
      <DialogContent dividers>{children}</DialogContent>
      <DialogActions>{actions}</DialogActions>
    </Dialog>
  );
}

function Section({ children }) {
  return <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: "repeat(2, minmax(0, 1fr))", mt: 1 }}>{children}</Box>;
}

export function EmployeeDialog({ open, onClose, onSaved, initialData = null }) {
  const isEdit = Boolean(initialData);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    employeeFirstName: initialData?.employeeFirstName ?? "",
    employeeLastName: initialData?.employeeLastName ?? "",
    email: initialData?.email ?? "",
    mobile: initialData?.mobile ?? "",
    doj: initialData?.doj ?? "",
    dob: initialData?.dob ?? "",
    idCardNumber: initialData?.idCardNumber ?? "",
    idProof: initialData?.idProof ?? "",
    sex: initialData?.sex ?? "",
    designation: initialData?.designation ?? "",
    orgLevel: initialData?.orgLevel ?? "",
    salary: initialData?.salary ?? 0,
    deptId: initialData?.deptId ?? 0,
    addressId: initialData?.addressId ?? 0,
  });

  async function submit() {
    try {
      if (isEdit) {
        await updateEmployee({ ...form, employeeId: initialData.employeeId, delFlag: false });
      } else {
        await addEmployee({ ...form, delFlag: false });
      }
      setMessage(`Employee ${isEdit ? "updated" : "added"} successfully.`);
      setError("");
      onSaved?.();
    } catch {
      setError(`Failed to ${isEdit ? "update" : "add"} employee.`);
    }
  }

  return (
    <BaseDialog open={open} onClose={onClose} title={isEdit ? "Edit Employee" : "Add Employee"} maxWidth="lg" actions={<><Button onClick={onClose}>Cancel</Button><Button variant="contained" onClick={submit}>{isEdit ? "Update" : "Save"}</Button></>}>
      <Section>
        {["employeeFirstName","employeeLastName","email","mobile","doj","dob","idCardNumber","idProof","designation","orgLevel","salary","deptId","addressId"].map((key) => (
          <TextField key={key} label={key} type={key === "doj" || key === "dob" ? "date" : "text"} InputLabelProps={key === "doj" || key === "dob" ? { shrink: true } : undefined} value={form[key]} onChange={(e) => setForm((c) => ({ ...c, [key]: e.target.value }))} />
        ))}
        <TextField select label="Gender" value={form.sex} onChange={(e) => setForm((c) => ({ ...c, sex: e.target.value }))}>
          <MenuItem value="Male">Male</MenuItem>
          <MenuItem value="Female">Female</MenuItem>
        </TextField>
      </Section>
      {message ? <Alert severity="success" sx={{ mt: 2 }}>{message}</Alert> : null}
      {error ? <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert> : null}
    </BaseDialog>
  );
}

export function TenantDialog({ open, onClose, onSaved }) {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    tenantName: "",
    passportNo: "",
    laborCardNo: "",
    ethnicity: "",
    sponsorName: "",
    cRNumber: "",
    telePhone: "",
    email: "",
    area: "",
    postalCode: "",
    postBoxNumber: "",
  });

  async function submit() {
    try {
      await addTenant(form);
      setMessage("Tenant added successfully.");
      setError("");
      onSaved?.();
    } catch {
      setError("Failed to add tenant.");
    }
  }

  return (
    <BaseDialog open={open} onClose={onClose} title="Add Tenant" actions={<><Button onClick={onClose}>Cancel</Button><Button variant="contained" onClick={submit}>Submit</Button></>}>
      <Section>
        {Object.keys(form).map((key) => (
          <TextField key={key} label={key} value={form[key]} onChange={(e) => setForm((c) => ({ ...c, [key]: e.target.value }))} />
        ))}
      </Section>
      {message ? <Alert severity="success" sx={{ mt: 2 }}>{message}</Alert> : null}
      {error ? <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert> : null}
    </BaseDialog>
  );
}

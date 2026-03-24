import {
  Alert,
  Box,
  Button,
  Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  MenuItem,
  TextField,
} from "@mui/material";
import { useEffect, useState } from "react";
import {
  costOfACandMaintenance,
  doorFacingOptions,
  garbageDisposal,
  insideCleaning,
  outsideCleaning,
  phoneProvidedBy,
  positions,
  shopLicense,
  unitStatuses,
  windowsTypes,
} from "../data/formOptions";
import { createEnquiry } from "../services/customerApi";
import {
  createResidentialSubunit,
  createSubunit,
  createTenancy,
  getAllTenants,
  getResidentialUnitSubTypes,
  getUnitProfileTypes,
  getUnitSubTypes,
  uploadDocument,
} from "../services/propertyApi";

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

export function UnitProfileDialog({ open, onClose, onSaved, propertyData }) {
  const [types, setTypes] = useState([]);
  const [subtypes, setSubtypes] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    unitProfileType: "",
    unitProfileSubType: "",
    unitName: "",
    buildingNumber: "",
    areaOfUnit: "",
    area: "",
    doorFacing: "",
    noOfInnerRooms: 0,
    windowsType: "",
    phoneProvidedBy: "",
    preferencialPosition: "",
    dimension: "",
    floorNo: "",
    electriciyAccountNo: "",
    waterAccountNo: "",
    security: "TRUE",
    innerRooms: "Yes",
    unitStatus: "Vacant",
  });

  useEffect(() => {
    if (!open || !propertyData?.propertiesCategory) return;
    getUnitProfileTypes(propertyData.propertiesCategory).then((res) => {
      setTypes(Object.entries(res ?? {}).map(([key, value]) => ({ value: key, title: value })));
    }).catch(() => setTypes([]));
  }, [open, propertyData]);

  async function loadSubtypes(type) {
    const response = await (propertyData?.propertiesCategory === "Residential" ? getResidentialUnitSubTypes() : getUnitSubTypes());
    setSubtypes(Object.entries(response ?? {}).map(([key, value]) => ({ value: key, title: value })));
    setForm((current) => ({ ...current, unitProfileType: type }));
  }

  async function submit() {
    try {
      if (propertyData?.propertiesCategory === "Residential") {
        await createResidentialSubunit({ ...form, propertyId: propertyData.propertyId, propertiesCategory: propertyData.propertiesCategory });
      } else {
        await createSubunit({
          addressId: propertyData.address?.addressId,
          areaOfUnit: Number(form.areaOfUnit || 0),
          dimension: form.dimension,
          electriciyAccountNo: form.electriciyAccountNo,
          floorNo: Number(form.floorNo || 0),
          phoneProvidedBy: form.phoneProvidedBy,
          preferencialPosition: form.preferencialPosition,
          propertiesCategory: propertyData.propertiesCategory,
          propertyId: propertyData.propertyId,
          security: form.security,
          subCustodianId: 0,
          unitName: form.unitName,
          unitProfileSubType: form.unitProfileSubType,
          unitProfileType: form.unitProfileType,
          unitStatus: form.unitStatus,
          waterAccountNo: form.waterAccountNo,
          windowsType: form.windowsType,
          innerRooms: form.innerRooms,
        });
      }
      setMessage("Unit profile saved successfully.");
      setError("");
      onSaved?.();
    } catch {
      setError("Failed to save unit profile.");
    }
  }

  return (
    <BaseDialog open={open} onClose={onClose} title="Unit Profile" maxWidth="lg" actions={<><Button onClick={onClose}>Cancel</Button><Button variant="contained" onClick={submit}>Submit</Button></>}>
      <Section>
        <TextField select label="Unit Profile Type" value={form.unitProfileType} onChange={(e) => loadSubtypes(e.target.value)}>{types.map((item) => <MenuItem key={item.value} value={item.title}>{item.title}</MenuItem>)}</TextField>
        <TextField select label="Unit Profile Sub Type" value={form.unitProfileSubType} onChange={(e) => setForm((c) => ({ ...c, unitProfileSubType: e.target.value }))}>{subtypes.map((item) => <MenuItem key={item.value} value={item.title}>{item.title}</MenuItem>)}</TextField>
        <TextField label="Unit Name" value={form.unitName} onChange={(e) => setForm((c) => ({ ...c, unitName: e.target.value }))} />
        <TextField label="Building No." value={form.buildingNumber} onChange={(e) => setForm((c) => ({ ...c, buildingNumber: e.target.value }))} />
        <TextField label="Area Of Unit" value={form.areaOfUnit} onChange={(e) => setForm((c) => ({ ...c, areaOfUnit: e.target.value }))} />
        {propertyData?.propertiesCategory === "Residential" ? <TextField label="Area" value={form.area} onChange={(e) => setForm((c) => ({ ...c, area: e.target.value }))} /> : null}
        <TextField select label="Door Facing" value={form.doorFacing} onChange={(e) => setForm((c) => ({ ...c, doorFacing: e.target.value }))}>{doorFacingOptions.map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}</TextField>
        {propertyData?.propertiesCategory === "Residential" ? <TextField label="No. Of Inner Rooms" value={form.noOfInnerRooms} onChange={(e) => setForm((c) => ({ ...c, noOfInnerRooms: e.target.value }))} /> : null}
        {propertyData?.propertiesCategory !== "Residential" ? <TextField select label="Windows Type" value={form.windowsType} onChange={(e) => setForm((c) => ({ ...c, windowsType: e.target.value }))}>{windowsTypes.map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}</TextField> : null}
        <TextField select label="Phone Provided By" value={form.phoneProvidedBy} onChange={(e) => setForm((c) => ({ ...c, phoneProvidedBy: e.target.value }))}>{phoneProvidedBy.map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}</TextField>
        <TextField select label="Preferencial Position" value={form.preferencialPosition} onChange={(e) => setForm((c) => ({ ...c, preferencialPosition: e.target.value }))}>{positions.map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}</TextField>
        {propertyData?.propertiesCategory !== "Residential" ? <TextField label="Dimension" value={form.dimension} onChange={(e) => setForm((c) => ({ ...c, dimension: e.target.value }))} /> : null}
        <TextField label="Floor No" value={form.floorNo} onChange={(e) => setForm((c) => ({ ...c, floorNo: e.target.value }))} />
        <TextField label="Electricity Account No" value={form.electriciyAccountNo} onChange={(e) => setForm((c) => ({ ...c, electriciyAccountNo: e.target.value }))} />
        <TextField label="Water Account No" value={form.waterAccountNo} onChange={(e) => setForm((c) => ({ ...c, waterAccountNo: e.target.value }))} />
        <TextField select label="Unit Status" value={form.unitStatus} onChange={(e) => setForm((c) => ({ ...c, unitStatus: e.target.value }))}>{unitStatuses.map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}</TextField>
      </Section>
      {message ? <Alert severity="success" sx={{ mt: 2 }}>{message}</Alert> : null}
      {error ? <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert> : null}
    </BaseDialog>
  );
}

export function TenancyDialog({ open, onClose, onSaved, unit, propertyData }) {
  const [tenants, setTenants] = useState([]);
  const [businessType, setBusinessType] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    tenantId: "",
    garbageDisposal: "",
    insideCleaning: "",
    outsideCleaning: "",
    costOfACandMaintenance: "",
    unitLicense: "",
    typeOfBusiness: "",
    tenancyCommencingDate: "",
    tenancyExpiryDate: "",
    keysHandOverDate: "",
    keysReturnDate: "",
    tenancyTennure: "",
    rent: 0,
    renewalProposedTerms: 0,
    maintenanceAmount: 0,
    comments: "",
    appliancesProvided: false,
    airconditionProvided: false,
  });

  useEffect(() => {
    if (!open) return;
    Promise.all([
      getAllTenants(),
      propertyData?.propertiesCategory === "Residential" ? getResidentialUnitSubTypes() : getUnitSubTypes(),
    ]).then(([tenantRes, subtypeRes]) => {
      setTenants(tenantRes ?? []);
      setBusinessType(Object.entries(subtypeRes ?? {}).map(([key, value]) => ({ value: key, title: value })));
    }).catch(() => {});
  }, [open, propertyData]);

  async function submit() {
    try {
      await createTenancy({
        ...form,
        tenantId: Number(form.tenantId),
        propertyId: Number(propertyData.propertyId),
        unitProfileId: Number(unit.unitProfileId),
        custodianId: 1,
        modeOfPayment: "Cash",
        tenancyStatus: "PendingActivation",
        appliancesProvided: String(form.appliancesProvided),
        airconditionProvided: String(form.airconditionProvided),
        propertyCategory: propertyData.propertiesCategory,
        maintenanceAmount: Number(form.maintenanceAmount),
      });
      setMessage("Tenancy created successfully.");
      setError("");
      onSaved?.();
    } catch {
      setError("Failed to create tenancy.");
    }
  }

  return (
    <BaseDialog open={open} onClose={onClose} title="Add Tenancy" maxWidth="lg" actions={<><Button onClick={onClose}>Cancel</Button><Button variant="contained" onClick={submit}>Submit</Button></>}>
      <Section>
        <TextField select label="Tenant" value={form.tenantId} onChange={(e) => setForm((c) => ({ ...c, tenantId: e.target.value }))}>{tenants.map((item) => <MenuItem key={item.tenantId} value={item.tenantId}>{item.tenantName}</MenuItem>)}</TextField>
        <TextField select label="Garbage Disposal" value={form.garbageDisposal} onChange={(e) => setForm((c) => ({ ...c, garbageDisposal: e.target.value }))}>{garbageDisposal.map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}</TextField>
        <TextField select label="Inside Cleaning" value={form.insideCleaning} onChange={(e) => setForm((c) => ({ ...c, insideCleaning: e.target.value }))}>{insideCleaning.map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}</TextField>
        <TextField select label="Outside Cleaning" value={form.outsideCleaning} onChange={(e) => setForm((c) => ({ ...c, outsideCleaning: e.target.value }))}>{outsideCleaning.map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}</TextField>
        <TextField select label="Cost of AC and Maintenance" value={form.costOfACandMaintenance} onChange={(e) => setForm((c) => ({ ...c, costOfACandMaintenance: e.target.value }))}>{costOfACandMaintenance.map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}</TextField>
        <TextField select label="Unit License" value={form.unitLicense} onChange={(e) => setForm((c) => ({ ...c, unitLicense: e.target.value }))}>{shopLicense.map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}</TextField>
        <TextField select label="Unit Profile Sub Type" value={form.typeOfBusiness} onChange={(e) => setForm((c) => ({ ...c, typeOfBusiness: e.target.value }))}>{businessType.map((item) => <MenuItem key={item.value} value={item.value}>{item.title}</MenuItem>)}</TextField>
        <TextField type="date" label="Tenancy Commencing Date" InputLabelProps={{ shrink: true }} value={form.tenancyCommencingDate} onChange={(e) => setForm((c) => ({ ...c, tenancyCommencingDate: e.target.value }))} />
        <TextField type="date" label="Tenancy Expiry Date" InputLabelProps={{ shrink: true }} value={form.tenancyExpiryDate} onChange={(e) => setForm((c) => ({ ...c, tenancyExpiryDate: e.target.value }))} />
        <TextField type="date" label="Key Handover Date" InputLabelProps={{ shrink: true }} value={form.keysHandOverDate} onChange={(e) => setForm((c) => ({ ...c, keysHandOverDate: e.target.value }))} />
        <TextField type="date" label="Key Return Date" InputLabelProps={{ shrink: true }} value={form.keysReturnDate} onChange={(e) => setForm((c) => ({ ...c, keysReturnDate: e.target.value }))} />
        <TextField label="Tenancy Tenure" value={form.tenancyTennure} onChange={(e) => setForm((c) => ({ ...c, tenancyTennure: e.target.value }))} />
        <TextField label="Rent" value={form.rent} onChange={(e) => setForm((c) => ({ ...c, rent: e.target.value }))} />
        <TextField label="Renewal Proposed Terms" value={form.renewalProposedTerms} onChange={(e) => setForm((c) => ({ ...c, renewalProposedTerms: e.target.value }))} />
        <TextField label="Maintenance Amount" value={form.maintenanceAmount} onChange={(e) => setForm((c) => ({ ...c, maintenanceAmount: e.target.value }))} />
        <TextField label="Comments" value={form.comments} onChange={(e) => setForm((c) => ({ ...c, comments: e.target.value }))} multiline minRows={3} sx={{ gridColumn: "1 / -1" }} />
        <FormControlLabel control={<Checkbox checked={form.appliancesProvided} onChange={(e) => setForm((c) => ({ ...c, appliancesProvided: e.target.checked }))} />} label="Appliances Provided" />
        <FormControlLabel control={<Checkbox checked={form.airconditionProvided} onChange={(e) => setForm((c) => ({ ...c, airconditionProvided: e.target.checked }))} />} label="Air condition Provided" />
      </Section>
      {message ? <Alert severity="success" sx={{ mt: 2 }}>{message}</Alert> : null}
      {error ? <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert> : null}
    </BaseDialog>
  );
}

export function EnquiryDialog({ open, onClose, onSaved, unitProfileId, propType }) {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    tenantName: "",
    passportNo: "",
    laborCardNo: "",
    ethnicity: "",
    sponsorName: "",
    telePhone: "",
    email: "",
    postalCode: "",
    postBoxNumber: "",
    tenancyRequiredDate: "",
    tenancyExpiryDate: "",
    familyMemberCount: 0,
    propertiesCategory: propType ?? "",
  });
  async function submit() {
    try {
      await createEnquiry({ ...form, unitProfileId });
      setMessage("Enquiry created successfully.");
      setError("");
      onSaved?.();
    } catch {
      setError("Failed to create enquiry.");
    }
  }
  return (
    <BaseDialog open={open} onClose={onClose} title="Create Enquiry" actions={<><Button onClick={onClose}>Cancel</Button><Button variant="contained" onClick={submit}>Submit</Button></>}>
      <Section>
        {Object.keys(form).map((key) => <TextField key={key} label={key} type={key.toLowerCase().includes("date") ? "date" : "text"} InputLabelProps={key.toLowerCase().includes("date") ? { shrink: true } : undefined} value={form[key]} onChange={(e) => setForm((c) => ({ ...c, [key]: e.target.value }))} />)}
      </Section>
      {message ? <Alert severity="success" sx={{ mt: 2 }}>{message}</Alert> : null}
      {error ? <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert> : null}
    </BaseDialog>
  );
}

export function DocumentUploadDialog({ open, onClose, onSaved, tenancyId }) {
  const [documentType, setDocumentType] = useState("");
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  async function submit() {
    if (!file || !tenancyId) {
      setError("File and tenancy are required.");
      return;
    }
    const formData = new FormData();
    formData.append("file", file);
    formData.append("tenancyId", tenancyId);
    formData.append("documentType", documentType);
    try {
      await uploadDocument(formData);
      setMessage("Document uploaded successfully.");
      setError("");
      onSaved?.();
    } catch {
      setError("Failed to upload document.");
    }
  }
  return (
    <BaseDialog open={open} onClose={onClose} title="Upload Document" actions={<><Button onClick={onClose}>Cancel</Button><Button variant="contained" onClick={submit}>Upload</Button></>}>
      <Box sx={{ display: "grid", gap: 2, mt: 1 }}>
        <TextField label="Document Type" value={documentType} onChange={(e) => setDocumentType(e.target.value)} />
        <Button variant="outlined" component="label">Choose File<input hidden type="file" onChange={(e) => setFile(e.target.files?.[0] ?? null)} /></Button>
        {message ? <Alert severity="success">{message}</Alert> : null}
        {error ? <Alert severity="error">{error}</Alert> : null}
      </Box>
    </BaseDialog>
  );
}

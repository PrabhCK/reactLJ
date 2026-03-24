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
import { useEffect, useState } from "react";
import { currencies, idCardTypes, propTypes } from "../data/formOptions";
import {
  createOwnerProfile,
  createProperty,
  getCaretakerProfiles,
  getCountries,
  getOwnerProfiles,
  getPropertyTypes,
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

export function OwnerDialog({ open, onClose, onSaved }) {
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    ownerOrLeasorName: "",
    idCardNo: "",
    typeOfIdCard: "",
    phoneNo: "",
    emaiId: "",
    nationalityOfOwner: "",
    address: {
      buildingName: "",
      addressLine1: "",
      landMark: "",
      roadName: "",
      roadNo: "",
      street: "",
      area: "",
      districtMunicipality: "",
      state: "",
      country: "",
      zipcode: "",
    },
  });

  useEffect(() => {
    if (open) {
      getCountries().then(setCountries).catch(() => setCountries([]));
    }
  }, [open]);

  function setField(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function setAddressField(key, value) {
    setForm((current) => ({ ...current, address: { ...current.address, [key]: value } }));
  }

  async function submit() {
    try {
      await createOwnerProfile({ ...form, ownershipStatus: "Current" });
      setMessage("Owner/Leaser profile created successfully.");
      setError("");
      onSaved?.();
    } catch {
      setError("Failed to create owner/leaser profile.");
    }
  }

  return (
    <BaseDialog
      open={open}
      onClose={onClose}
      title="Add Owner / Leaser"
      actions={<><Button onClick={onClose}>Cancel</Button><Button variant="contained" onClick={submit}>Save</Button></>}
    >
      <Section>
        <TextField label="Name" value={form.ownerOrLeasorName} onChange={(e) => setField("ownerOrLeasorName", e.target.value)} />
        <TextField select label="Type Of Id Card" value={form.typeOfIdCard} onChange={(e) => setField("typeOfIdCard", e.target.value)}>{idCardTypes.map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}</TextField>
        <TextField label="ID Card No." value={form.idCardNo} onChange={(e) => setField("idCardNo", e.target.value)} />
        <TextField label="Phone No" value={form.phoneNo} onChange={(e) => setField("phoneNo", e.target.value)} />
        <TextField label="Email" value={form.emaiId} onChange={(e) => setField("emaiId", e.target.value)} />
        <TextField label="Nationality" value={form.nationalityOfOwner} onChange={(e) => setField("nationalityOfOwner", e.target.value)} />
        <TextField label="Building Name" value={form.address.buildingName} onChange={(e) => setAddressField("buildingName", e.target.value)} />
        <TextField label="Address Line 1" value={form.address.addressLine1} onChange={(e) => setAddressField("addressLine1", e.target.value)} />
        <TextField label="Landmark" value={form.address.landMark} onChange={(e) => setAddressField("landMark", e.target.value)} />
        <TextField label="Road Name" value={form.address.roadName} onChange={(e) => setAddressField("roadName", e.target.value)} />
        <TextField label="Road No" value={form.address.roadNo} onChange={(e) => setAddressField("roadNo", e.target.value)} />
        <TextField label="Street" value={form.address.street} onChange={(e) => setAddressField("street", e.target.value)} />
        <TextField label="Area" value={form.address.area} onChange={(e) => setAddressField("area", e.target.value)} />
        <TextField label="District Municipality" value={form.address.districtMunicipality} onChange={(e) => setAddressField("districtMunicipality", e.target.value)} />
        <TextField
          select
          label="Country"
          value={form.address.country}
          onChange={(e) => {
            const selected = countries.find((item) => item.countryName === e.target.value);
            setStates(selected?.state ?? []);
            setAddressField("country", e.target.value);
          }}
        >
          {countries.map((item) => <MenuItem key={item.countryName} value={item.countryName}>{item.countryName}</MenuItem>)}
        </TextField>
        <TextField select label="State" value={form.address.state} onChange={(e) => setAddressField("state", e.target.value)}>{states.map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}</TextField>
        <TextField label="Zip Code" value={form.address.zipcode} onChange={(e) => setAddressField("zipcode", e.target.value)} />
      </Section>
      {message ? <Alert severity="success" sx={{ mt: 2 }}>{message}</Alert> : null}
      {error ? <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert> : null}
    </BaseDialog>
  );
}

export function PropertyDialog({ open, onClose, onSaved, initialData = null }) {
  const isEdit = Boolean(initialData);
  const [owners, setOwners] = useState([]);
  const [caretakers, setCaretakers] = useState([]);
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [categories, setCategories] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    propertyName: initialData?.propertyName ?? "",
    propertiesCategory: initialData?.propertiesCategory ?? "",
    currentOwner: initialData?.currentOwner ?? 0,
    previousOwner: initialData?.previousOwner ?? 0,
    careTaker: initialData?.careTaker ?? 0,
    googleMapRef: initialData?.googleMapRef ?? "",
    newOrOld: initialData?.newOrOld ?? "New",
    ageOfProperty: initialData?.ageOfProperty ?? 0,
    valueOfProperty: initialData?.valueOfProperty ?? "",
    ownershipDocuments: initialData?.ownershipDocuments ?? "",
    brokeragePaid: initialData?.brokeragePaid ?? false,
    brokerage: initialData?.brokerage ?? 0,
    nameOfBroker: initialData?.nameOfBroker ?? "",
    sourceOfFinance: initialData?.sourceOfFinance ?? "",
    currency: initialData?.currency ?? "INR",
    address: {
      buildingName: initialData?.address?.buildingName ?? "",
      addressLine1: initialData?.address?.addressLine1 ?? "",
      street: initialData?.address?.street ?? "",
      area: initialData?.address?.area ?? "",
      landMark: initialData?.address?.landMark ?? "",
      roadName: initialData?.address?.roadName ?? "",
      roadNo: initialData?.address?.roadNo ?? "",
      districtMuncipality: initialData?.address?.districtMuncipality ?? "",
      country: initialData?.address?.country ?? "",
      state: initialData?.address?.state ?? "",
      zipcode: initialData?.address?.zipcode ?? "",
    },
  });

  useEffect(() => {
    if (!open) return;
    Promise.all([getOwnerProfiles(), getCaretakerProfiles(), getCountries(), getPropertyTypes()])
      .then(([ownerRes, caretakerRes, countryRes, categoryRes]) => {
        setOwners(ownerRes ?? []);
        setCaretakers(caretakerRes ?? []);
        setCountries(countryRes ?? []);
        setCategories(categoryRes ?? []);
      })
      .catch(() => {});
  }, [open]);

  function setField(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }
  function setAddressField(key, value) {
    setForm((current) => ({ ...current, address: { ...current.address, [key]: value } }));
  }

  async function submit() {
    if (isEdit) {
      setMessage("Edit form opened successfully. The Angular app also treats this as a UI-only save flow.");
      setError("");
      onSaved?.();
      return;
    }
    try {
      await createProperty({ ...form, currentOwner: Number(form.currentOwner), previousOwner: Number(form.previousOwner) });
      setMessage("Property created successfully.");
      setError("");
      onSaved?.();
    } catch {
      setError("Failed to save property.");
    }
  }

  return (
    <BaseDialog
      open={open}
      onClose={onClose}
      title={isEdit ? "Edit Property" : "Add Property"}
      maxWidth="lg"
      actions={<><Button onClick={onClose}>{isEdit ? "Close" : "Cancel"}</Button><Button variant="contained" onClick={submit}>{isEdit ? "Save" : "Create"}</Button></>}
    >
      <Section>
        <TextField label="Name" value={form.propertyName} onChange={(e) => setField("propertyName", e.target.value)} />
        <TextField select label="Property Type" value={form.propertiesCategory} onChange={(e) => setField("propertiesCategory", e.target.value)}>{categories.map((item) => <MenuItem key={item.title ?? item} value={item.title ?? item}>{item.title ?? item}</MenuItem>)}</TextField>
        <TextField select label="Current Owner / Leaser Profile" value={form.currentOwner} onChange={(e) => setField("currentOwner", e.target.value)}>{owners.map((item) => <MenuItem key={item.ownerLeaserProfileId} value={item.ownerLeaserProfileId}>{item.ownerOrLeasorName}</MenuItem>)}</TextField>
        <TextField select label="Previous Owner / Leaser Profile" value={form.previousOwner} onChange={(e) => setField("previousOwner", e.target.value)}>{owners.map((item) => <MenuItem key={item.ownerLeaserProfileId} value={item.ownerLeaserProfileId}>{item.ownerOrLeasorName}</MenuItem>)}</TextField>
        <TextField label="Building Name" value={form.address.buildingName} onChange={(e) => setAddressField("buildingName", e.target.value)} />
        <TextField label="Address Line 1" value={form.address.addressLine1} onChange={(e) => setAddressField("addressLine1", e.target.value)} />
        <TextField label="Street" value={form.address.street} onChange={(e) => setAddressField("street", e.target.value)} />
        <TextField label="Area" value={form.address.area} onChange={(e) => setAddressField("area", e.target.value)} />
        <TextField label="Landmark" value={form.address.landMark} onChange={(e) => setAddressField("landMark", e.target.value)} />
        <TextField label="Road Name" value={form.address.roadName} onChange={(e) => setAddressField("roadName", e.target.value)} />
        <TextField label="Road No" value={form.address.roadNo} onChange={(e) => setAddressField("roadNo", e.target.value)} />
        <TextField label="District Municipality" value={form.address.districtMuncipality} onChange={(e) => setAddressField("districtMuncipality", e.target.value)} />
        <TextField select label="Country" value={form.address.country} onChange={(e) => { const selected = countries.find((item) => item.countryName === e.target.value); setStates(selected?.state ?? []); setAddressField("country", e.target.value); }}>{countries.map((item) => <MenuItem key={item.countryName} value={item.countryName}>{item.countryName}</MenuItem>)}</TextField>
        <TextField select label="State" value={form.address.state} onChange={(e) => setAddressField("state", e.target.value)}>{states.map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}</TextField>
        <TextField label="Zip Code" value={form.address.zipcode} onChange={(e) => setAddressField("zipcode", e.target.value)} />
        <TextField select label="Care Taker" value={form.careTaker} onChange={(e) => setField("careTaker", e.target.value)}>{caretakers.map((item) => <MenuItem key={item.employeeId} value={item.employeeId}>{item.custodianName ?? item.employeeFirstName}</MenuItem>)}</TextField>
        <TextField label="Google Map Reference" value={form.googleMapRef} onChange={(e) => setField("googleMapRef", e.target.value)} />
        <TextField select label="New / Old" value={form.newOrOld} onChange={(e) => setField("newOrOld", e.target.value)}>{propTypes.map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}</TextField>
        {form.newOrOld === "Old" ? <TextField label="Age of Property" value={form.ageOfProperty} onChange={(e) => setField("ageOfProperty", e.target.value)} /> : null}
        <TextField label="Value Of Property" value={form.valueOfProperty} onChange={(e) => setField("valueOfProperty", e.target.value)} />
        <TextField label="Ownership Documents" value={form.ownershipDocuments} onChange={(e) => setField("ownershipDocuments", e.target.value)} />
        <TextField select label="Brokerage Paid" value={String(form.brokeragePaid)} onChange={(e) => setField("brokeragePaid", e.target.value === "true")}><MenuItem value="true">Yes</MenuItem><MenuItem value="false">No</MenuItem></TextField>
        {form.brokeragePaid ? <TextField label="Brokerage" value={form.brokerage} onChange={(e) => setField("brokerage", e.target.value)} /> : null}
        {form.brokeragePaid ? <TextField label="Name Of Broker" value={form.nameOfBroker} onChange={(e) => setField("nameOfBroker", e.target.value)} /> : null}
        <TextField label="Source Of Finance" value={form.sourceOfFinance} onChange={(e) => setField("sourceOfFinance", e.target.value)} />
        <TextField select label="Currency" value={form.currency} onChange={(e) => setField("currency", e.target.value)}>{currencies.map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}</TextField>
      </Section>
      {message ? <Alert severity="success" sx={{ mt: 2 }}>{message}</Alert> : null}
      {error ? <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert> : null}
    </BaseDialog>
  );
}

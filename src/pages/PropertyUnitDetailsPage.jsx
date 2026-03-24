import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { Alert, Button, Stack, Tab, Tabs, Typography } from "@mui/material";
import DocumentsPanel from "../components/DocumentsPanel";
import LedgerPanel from "../components/LedgerPanel";
import TenancyPanel from "../components/TenancyPanel";
import { DocumentUploadDialog, EnquiryDialog, TenancyDialog, UnitProfileDialog } from "../components/UnitActionDialogs";
import UnitDetailsCard from "../components/UnitDetailsCard";
import {
  getDocuments,
  getInvoicesByUnitProfileId,
  getPaymentsByUnitProfileId,
  getResidentialUnitDetail,
  getTenancyDetail,
  getUnitDetail,
} from "../services/propertyApi";
import { getUnitImage } from "../utils/propertyMedia";

const propertyTabs = ["Details", "Tenancy", "Documents", "Ledger"];
const customerTabs = ["Details"];

export default function PropertyUnitDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const isCustomerView = location.pathname.startsWith("/user");
  const [activeTab, setActiveTab] = useState("Details");
  const [unit, setUnit] = useState(location.state?.unit ?? null);
  const [tenancy, setTenancy] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [payments, setPayments] = useState([]);
  const [ledgerLoading, setLedgerLoading] = useState(false);
  const [error, setError] = useState("");
  const [enquiryCreated, setEnquiryCreated] = useState(false);
  const [tenancyOpen, setTenancyOpen] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadUnit() {
      if (unit) {
        return;
      }

      try {
        const propertyUnit = await getUnitDetail(id);
        if (!cancelled) {
          setUnit({ ...propertyUnit, imgUrl: getUnitImage(propertyUnit.unitProfileType) });
        }
      } catch {
        try {
          const residentialUnit = await getResidentialUnitDetail(id);
          if (!cancelled) {
            setUnit({ ...residentialUnit, imgUrl: getUnitImage(residentialUnit.unitProfileType) });
          }
        } catch {
          if (!cancelled) {
            setError("Failed to load unit details.");
          }
        }
      }
    }

    loadUnit();
    return () => {
      cancelled = true;
    };
  }, [id, unit]);

  useEffect(() => {
    if (!unit?.unitProfileId) {
      return;
    }

    getTenancyDetail({ unitProfileId: unit.unitProfileId, tenancyStatus: "Active" })
      .then((response) => {
        setTenancy(response);
        if (response?.tenancyId) {
          getDocuments(response.tenancyId).then(setDocuments).catch(() => setDocuments([]));
        } else {
          setDocuments([]);
        }
      })
      .catch(() => setTenancy(null));
  }, [unit]);

  useEffect(() => {
    if (activeTab !== "Ledger" || !unit?.unitProfileId) {
      return;
    }

    setLedgerLoading(true);
    Promise.all([
      getInvoicesByUnitProfileId(unit.unitProfileId).catch(() => []),
      getPaymentsByUnitProfileId(unit.unitProfileId).catch(() => []),
    ]).then(([invoiceResponse, paymentResponse]) => {
      setInvoices(invoiceResponse ?? []);
      setPayments(paymentResponse ?? []);
      setLedgerLoading(false);
    });
  }, [activeTab, unit]);

  if (!unit) {
    return (
      <section className="content-section">
        <Alert severity="info">Loading unit details...</Alert>
        {error ? <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert> : null}
      </section>
    );
  }

  return (
    <section className="content-section detail-shell">
      <Button variant="text" size="small" onClick={() => navigate(-1)} sx={{ justifySelf: "start" }}>
        Back
      </Button>

      <div className="detail-hero">
        <div className="detail-copy">
          <p className="eyebrow">{isCustomerView ? "Customer Module" : "Property Module"}</p>
          <Typography variant="h5">{unit.unitName}</Typography>
        </div>
        <Stack direction="row" spacing={1} className="detail-actions">
          {!isCustomerView ? <Button variant="outlined" size="small" onClick={() => setEditOpen(true)}>Edit Details</Button> : null}
          {!isCustomerView && !tenancy?.tenancyId ? (
            <Button variant="outlined" size="small" onClick={() => setTenancyOpen(true)}>Add Tenancy</Button>
          ) : null}
          <Button variant="contained" size="small" onClick={() => setEnquiryOpen(true)}>Enquire Now</Button>
        </Stack>
      </div>

      <Tabs value={activeTab} onChange={(_, value) => setActiveTab(value)}>
        {(isCustomerView ? customerTabs : propertyTabs).map((tab) => (
          <Tab key={tab} value={tab} label={tab} />
        ))}
      </Tabs>

      {activeTab === "Details" ? <UnitDetailsCard unit={unit} /> : null}
      {!isCustomerView && activeTab === "Tenancy" ? <TenancyPanel tenancy={tenancy} showStatusChange /> : null}
      {!isCustomerView && activeTab === "Documents" ? <DocumentsPanel documents={documents} canUpload onUploadClick={() => setUploadOpen(true)} /> : null}
      {!isCustomerView && activeTab === "Ledger" ? (
        <LedgerPanel invoices={invoices} payments={payments} loading={ledgerLoading} />
      ) : null}

      {enquiryCreated ? (
        <Alert severity="success">
          Your enquiry is submitted. The property manager will contact you soon.
        </Alert>
      ) : null}
      {error ? <Alert severity="error">{error}</Alert> : null}
      <UnitProfileDialog open={editOpen} onClose={() => setEditOpen(false)} onSaved={() => setEditOpen(false)} propertyData={{ propertiesCategory: unit.propertiesCategory ?? location.state?.propType ?? "Residential", propertyId: location.state?.propertyId ?? 0, address: {} }} />
      <TenancyDialog open={tenancyOpen} onClose={() => setTenancyOpen(false)} onSaved={() => setTenancyOpen(false)} unit={unit} propertyData={{ propertiesCategory: unit.propertiesCategory ?? "Residential", propertyId: location.state?.propertyId ?? 0 }} />
      <DocumentUploadDialog open={uploadOpen} onClose={() => setUploadOpen(false)} onSaved={() => setUploadOpen(false)} tenancyId={tenancy?.tenancyId} />
      <EnquiryDialog open={enquiryOpen} onClose={() => setEnquiryOpen(false)} onSaved={() => { setEnquiryOpen(false); setEnquiryCreated(true); }} unitProfileId={unit?.unitProfileId ?? id} propType={location.state?.propType ?? unit.propertiesCategory ?? ""} />
    </section>
  );
}

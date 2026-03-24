import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { Alert, Button, Paper, Tab, Tabs, Table, TableBody, TableCell, TableHead, TableRow, Typography } from "@mui/material";
import DocumentsPanel from "../components/DocumentsPanel";
import TenancyPanel from "../components/TenancyPanel";
import { DocumentUploadDialog } from "../components/UnitActionDialogs";
import UnitDetailsCard from "../components/UnitDetailsCard";
import { getDocuments, getTenancyDetail } from "../services/propertyApi";
import { getTenantUnits } from "../services/tenantApi";
import { getUnitImage } from "../utils/propertyMedia";

const tabs = ["Details", "Tenancy", "Documents"];

export default function TenantUnitProfilesPage({ fromSearch = false, routeUnit = null }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();
  const [unitList, setUnitList] = useState([]);
  const [unit, setUnit] = useState(routeUnit ?? location.state?.unit ?? null);
  const [tenancy, setTenancy] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [activeTab, setActiveTab] = useState("Details");
  const [error, setError] = useState("");
  const [uploadOpen, setUploadOpen] = useState(false);

  useEffect(() => {
    if (routeUnit) {
      setUnit(routeUnit);
      return;
    }

    getTenantUnits()
      .then((response) => {
        const normalized = (response ?? []).map((item) => ({
          ...item,
          imgUrl: getUnitImage(item.unitProfileType),
        }));
        setUnitList(normalized);
        if (routeUnit ?? location.state?.unit) {
          return;
        }
        if (id) {
          setUnit(normalized.find((item) => String(item.unitProfileId) === String(id)) ?? normalized[0] ?? null);
        } else {
          setUnit(normalized[0] ?? null);
        }
      })
      .catch(() => setError("Failed to load tenant unit profiles."));
  }, [id, location.state, routeUnit]);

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

  return (
    <section className="content-section detail-shell">
      {!fromSearch ? (
        <Paper variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
          <Typography variant="subtitle1" sx={{ mb: 1 }}>Unit Profiles</Typography>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>#</TableCell>
                <TableCell>Unit Name</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {unitList.length ? (
                unitList.map((item, index) => (
                  <TableRow key={item.unitProfileId ?? index}>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>{item.unitName}</TableCell>
                    <TableCell>{item.unitStatus}</TableCell>
                    <TableCell>
                      <Button variant="text" size="small" onClick={() => setUnit(item)}>
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4}><Alert severity="info">No data available !!</Alert></TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </Paper>
      ) : null}

      {unit ? (
        <>
          <div className="detail-hero">
            <div className="detail-copy">
              <p className="eyebrow">Tenant Module</p>
              <Typography variant="h5">{unit.unitName}</Typography>
            </div>
            {fromSearch ? (
              <div className="detail-actions">
                <Button variant="text" size="small" onClick={() => navigate(-1)}>
                  Back
                </Button>
              </div>
            ) : null}
          </div>

          <Tabs value={activeTab} onChange={(_, value) => setActiveTab(value)}>
            {tabs.map((tab) => <Tab key={tab} value={tab} label={tab} />)}
          </Tabs>

          {activeTab === "Details" ? <UnitDetailsCard unit={unit} /> : null}
          {activeTab === "Tenancy" ? <TenancyPanel tenancy={tenancy} /> : null}
          {activeTab === "Documents" ? <DocumentsPanel documents={documents} canUpload onUploadClick={() => setUploadOpen(true)} /> : null}
        </>
      ) : (
        <Alert severity="info">No unit selected.</Alert>
      )}

      {error ? <Alert severity="error">{error}</Alert> : null}
      <DocumentUploadDialog open={uploadOpen} onClose={() => setUploadOpen(false)} onSaved={() => setUploadOpen(false)} tenancyId={tenancy?.tenancyId} />
    </section>
  );
}

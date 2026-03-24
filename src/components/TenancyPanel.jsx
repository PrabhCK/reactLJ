import { Alert, Card, CardContent, Chip, Grid, Paper, Table, TableBody, TableCell, TableHead, TableRow, Typography } from "@mui/material";

export default function TenancyPanel({ tenancy, showStatusChange = false }) {
  if (!tenancy?.tenancyId) {
    return (
      <>
        <Alert severity="info">No Tenancy Found !!</Alert>
        <Paper variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
          <Typography variant="subtitle1" sx={{ mb: 1 }}>Tenancy List</Typography>
          <Alert severity="info">No data available !!</Alert>
        </Paper>
      </>
    );
  }

  const detailRows = [
    ["Garbage Disposal", tenancy.garbageDisposal],
    ["Inside Cleaning", tenancy.insideCleaning],
    ["Cost of AC and Maintenance", tenancy.costOfACandMaintenance],
    ["Type of License", tenancy.unitLicense],
    ["Custodian ID", tenancy.custodianId],
    ["Tenancy Commencing Date", tenancy.tenancyCommencingDate],
    ["Tenancy Expiry Date", tenancy.tenancyExpiryDate],
    ["Tenancy Tenure", tenancy.tenancyTennure],
    ["Renewal Proposed Terms", tenancy.renewalProposedTerms],
    ["Maintenance Amount", tenancy.maintenanceAmount],
    ["Rent", tenancy.rent],
    ["Mode of Payment", tenancy.modeOfPayment],
    ["Comments", tenancy.comments],
    ["Tenant ID", tenancy.tenantId],
  ];

  return (
    <Grid container spacing={2}>
      <Grid item xs={12} sm={6} md={3}>
        <Card variant="outlined" sx={{ borderRadius: 3 }}><CardContent><Typography variant="caption" color="text.secondary">Current Tenant</Typography><Typography fontWeight={600}>-</Typography></CardContent></Card>
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <Card variant="outlined" sx={{ borderRadius: 3 }}><CardContent><Typography variant="caption" color="text.secondary">Tenancy ID</Typography><Typography fontWeight={600}>{tenancy.tenancyId}</Typography></CardContent></Card>
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <Card variant="outlined" sx={{ borderRadius: 3 }}><CardContent><Typography variant="caption" color="text.secondary">Status</Typography><Chip size="small" label={tenancy.tenancyStatus} sx={{ mt: 0.5 }} /></CardContent></Card>
      </Grid>
      {showStatusChange ? (
        <Grid item xs={12} sm={6} md={3}>
          <Card variant="outlined" sx={{ borderRadius: 3 }}><CardContent><Typography variant="caption" color="text.secondary">Status Change</Typography><Typography fontWeight={600}>Select Status</Typography></CardContent></Card>
        </Grid>
      ) : null}

      {detailRows.map(([label, value]) => (
        <Grid item xs={12} sm={6} md={4} key={label}>
          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent sx={{ p: 1.5 }}>
              <Typography variant="caption" color="text.secondary">{label}</Typography>
              <Typography variant="body2" fontWeight={600}>{value ?? "-"}</Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}

      <Grid item xs={12}>
        <Paper variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
          <Typography variant="subtitle1" sx={{ mb: 1 }}>Tenancy List</Typography>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>#</TableCell>
                <TableCell>Tenancy Id</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Expiry Date</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow>
                <TableCell>1</TableCell>
                <TableCell>{tenancy.tenancyId}</TableCell>
                <TableCell>{tenancy.tenancyStatus}</TableCell>
                <TableCell>{tenancy.tenancyExpiryDate ?? "-"}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </Paper>
      </Grid>
    </Grid>
  );
}

import { Alert, Card, CardContent, Grid, Paper, Tab, Tabs, Table, TableBody, TableCell, TableHead, TableRow, Typography } from "@mui/material";
import { useMemo, useState } from "react";

export default function LedgerPanel({ invoices, payments, loading }) {
  const [activeTab, setActiveTab] = useState("consolidated");
  const invoiceCount = invoices.length;
  const paymentCount = payments.length;
  const totalInvoiceAmount = useMemo(
    () => invoices.reduce((sum, item) => sum + Number(item.totalAmount ?? 0), 0),
    [invoices]
  );

  if (loading) {
    return <Alert severity="info">Loading invoices...</Alert>;
  }

  return (
    <>
      <Tabs value={activeTab} onChange={(_, value) => setActiveTab(value)} sx={{ mb: 2 }}>
        <Tab value="consolidated" label={`Consolidated (${invoiceCount})`} />
        <Tab value="invoices" label={`Invoices (${invoiceCount})`} />
        <Tab value="payments" label={`Payments (${paymentCount})`} />
      </Tabs>

      {activeTab === "consolidated" ? (
        <Grid container spacing={2} sx={{ mb: 2 }}>
          {[
            ["Total Invoices", invoiceCount],
            ["Payments", paymentCount],
            ["Invoice Amount", totalInvoiceAmount],
          ].map(([label, value]) => (
            <Grid item xs={12} sm={4} key={label}>
              <Card variant="outlined" sx={{ borderRadius: 3 }}>
                <CardContent>
                  <Typography variant="caption" color="text.secondary">{label}</Typography>
                  <Typography variant="h6">{value}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      ) : null}

      <Paper variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
        {activeTab === "payments" ? (
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>#</TableCell>
                <TableCell>Payment Id</TableCell>
                <TableCell>Amount</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {payments.length ? (
                payments.map((item, index) => (
                  <TableRow key={item.transactionId ?? index}>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>{item.transactionId ?? "-"}</TableCell>
                    <TableCell>{item.amount ?? "-"}</TableCell>
                    <TableCell>{item.status ?? "-"}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4}><Alert severity="info">No data available!!</Alert></TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        ) : (
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Invoice Id</TableCell>
                <TableCell>Billing Type</TableCell>
                <TableCell>Invoice Date</TableCell>
                <TableCell>Due Date</TableCell>
                <TableCell>Amount</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {invoices.length ? (
                invoices.map((entry) => (
                  <TableRow key={entry.invoiceId}>
                    <TableCell>{entry.invoiceId}</TableCell>
                    <TableCell>{entry.commecialOrResidential ?? "-"}</TableCell>
                    <TableCell>{entry.invoiceDate ?? "-"}</TableCell>
                    <TableCell>{entry.dueDate ?? "-"}</TableCell>
                    <TableCell>{entry.totalAmount ?? "-"}</TableCell>
                    <TableCell>{entry.invoiceStatus ?? "-"}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6}><Alert severity="info">No ledger entries available.</Alert></TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        )}
      </Paper>
    </>
  );
}

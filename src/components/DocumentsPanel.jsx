import { Alert, Button, Paper, Stack, Table, TableBody, TableCell, TableHead, TableRow, TextField } from "@mui/material";

export default function DocumentsPanel({ documents, canUpload = false, onUploadClick }) {
  return (
    <Stack spacing={2}>
      {canUpload ? (
        <Stack direction={{ xs: "column", sm: "row" }} spacing={1}>
          <TextField size="small" fullWidth placeholder="E.g: PAN, Agreement" />
          <Button variant="contained" size="small" onClick={onUploadClick}>
            Upload Document
          </Button>
        </Stack>
      ) : null}

      <Paper variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>#</TableCell>
              <TableCell>Document Name</TableCell>
              <TableCell>Type</TableCell>
              <TableCell>Uploaded On</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {documents.length ? (
              documents.map((doc, index) => (
                <TableRow key={doc.id ?? index}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{doc.fileName ?? "-"}</TableCell>
                  <TableCell>{doc.documentType ?? "-"}</TableCell>
                  <TableCell>{doc.creationDate ?? "-"}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4}>
                  <Alert severity="info">No data available !!</Alert>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Paper>
    </Stack>
  );
}

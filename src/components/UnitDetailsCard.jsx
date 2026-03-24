import { Paper, Table, TableBody, TableCell, TableRow, Typography } from "@mui/material";

export default function UnitDetailsCard({ unit }) {
  const rows = [
    ["Unit No", unit?.unitNumber],
    ["Area of Unit", unit?.areaOfUnit],
    ["Type", unit?.unitProfileType],
    ["Sub Type", unit?.unitProfileSubType],
    ["Windows Type", unit?.windowsType],
    ["Dimensions", unit?.dimensions],
    ["Electricity Account No", unit?.electricityAccNo],
    ["Water Account No", unit?.waterAccNo],
    ["Inner Rooms", unit?.innerRooms],
    ["Security", unit?.securityProvided === "true" || unit?.securityProvided === true ? "Yes" : "No"],
    ["Unit Status", unit?.unitStatus],
  ];

  return (
    <Paper variant="outlined" sx={{ borderRadius: 3, overflow: "hidden" }}>
      <Typography variant="subtitle1" sx={{ px: 2, py: 1.5 }}>
        Unit Details
      </Typography>
      <Table size="small">
        <TableBody>
          {rows.map(([label, value]) => (
            <TableRow key={label}>
              <TableCell sx={{ width: "34%", fontWeight: 600, color: "text.secondary" }}>
                {label}
              </TableCell>
              <TableCell>{value ?? "-"}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
}

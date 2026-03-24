import { Button, Card, CardActionArea, CardContent, CardMedia, Stack, Typography } from "@mui/material";

export default function PropertyCard({ unit, onClick, actionLabel = "View Details" }) {
  return (
    <Card sx={{ borderRadius: 3, boxShadow: 2 }}>
      <CardActionArea onClick={() => onClick(unit)}>
        <CardMedia
          component="img"
          image={`/assets/img/${unit.imgUrl}`}
          alt={unit.unitName}
          sx={{ height: 170 }}
        />
        <CardContent sx={{ p: 1.5 }}>
          <Stack spacing={0.35}>
            <Typography variant="subtitle1" fontWeight={600}>
              {unit.unitName}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {unit.areaOfUnit}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {unit.maxRent}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {unit.unitProfileSubType}
            </Typography>
            <Button variant="text" size="small" sx={{ alignSelf: "flex-start", px: 0 }}>
              {actionLabel}
            </Button>
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}

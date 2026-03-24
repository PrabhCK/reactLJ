const UNIT_IMAGE_MAP = {
  Shop: "shop.jpeg",
  Basement: "basement.jpeg",
  Warehouse: "warehouse.jpeg",
  Room: "room.jpeg",
  Facility: "facility.jpeg",
  Godown: "placeholder.jpg",
  Hall: "hall.jpeg",
  OpenSpace: "open space.jpeg",
  OpenPlot: "open plot.jpeg",
  Villa: "villa.jpeg",
  Penthouse: "penthouse.jpeg",
  Studio: "studio.jpeg",
  Studioflat: "studio.jpeg",
  Market: "market.jpeg",
  Flat: "resendential.jpeg",
};

const PROPERTY_IMAGE_MAP = {
  "Small Commercial": "small_commercial.jpeg",
  "Large Commercial": "large_commercial.jpeg",
  Residential: "resendential.jpeg",
};

export function getUnitImage(unitType) {
  return UNIT_IMAGE_MAP[unitType ?? ""] ?? "placeholder.jpg";
}

export function getPropertyImage(propertyCategory) {
  return PROPERTY_IMAGE_MAP[propertyCategory ?? ""] ?? "placeholder.jpg";
}

export const PhoneProvidedBy = [
  { title: 'OWNER', value: 'OWN' },
  { title: 'TENANT', value: 'TNT' },
];
export const UnitStatus = [
  { title: 'Occupied', value: 'OCP' },
  { title: 'Vacant', value: 'NOP' },
  { title: 'Under Maintenance', value: 'UNM' },
  { title: 'Under Construction', value: 'UNC' },
];

export const Positions = [
  { title: 'Front', value: 'F' },
  { title: 'Back', value: 'B' },
  { title: 'Left', value: 'L' },
  { title: 'Right', value: 'R' },
];

export const WindowsTypes = [
  { title: 'GLASS', value: 'GLS' },
  { title: 'GRILL', value: 'GRL' },
];

export const Countries = [{ id: 1, title: 'India' }];

export const PropType = [
  { id: 1, title: 'New' },
  { id: 2, title: 'Old' },
];

export const GarbageDisposal = [
  { title: 'OWNER', value: 'OWN' },
  { title: 'TENANT', value: 'TNT' },
];
export const InsideCleaning = [
  { title: 'OWNER', value: 'OWN' },
  { title: 'TENANT', value: 'TNT' },
];
export const OutsideCleaning = [
  { title: 'OWNER', value: 'OWN' },
  { title: 'TENANT', value: 'TNT' },
];
export const ShopLicense = [
  { title: 'OWNER', value: 'OWN' },
  { title: 'TENANT', value: 'TNT' },
];
export const CostOfACandMaintenance = [
  { title: 'OWNER', value: 'OWN' },
  { title: 'TENANT', value: 'TNT' },
];

export const IDCardTypes = [
  { title: 'Aadhar Card', value: 'Aadhar' },
  { title: 'PAN', value: 'PAN' },
];
export const BusinessType = [
  { title: 'Hyper markets', value: 'HMT' },
  { title: 'Grocery  shops', value: 'GCS' },
  { title: 'Vegetable Shops', value: 'VGS' },
  { title: 'Meat Shop', value: 'MTS' },
  { title: 'Buchery Shop', value: 'BTS' },
  { title: 'Other type shops', value: 'OTS' },
  { title: 'Workshop', value: 'WKS' },
  { title: 'Automobile / Repairing Shop', value: 'ARS' },
  { title: 'Sanitary shop', value: 'SNS' },
  { title: 'Power generating shops', value: 'PGS' },
  { title: 'Showrooms', value: 'SHR' },
  { title: 'Office room', value: 'OFR' },
  { title: 'ATM  machine', value: 'ATR' },
  { title: 'Hotel rooms', value: 'HTR' },
  { title: 'Parking space', value: 'PRO' },
  { title: 'Utility area', value: 'UTO' },
  { title: 'Laundry', value: 'LNH' },
  { title: 'Cinema Houses', value: 'CMH' },
  { title: 'Restaurant', value: 'RSH' },
  { title: 'Meeting rooms / halls', value: 'MTH' },
  { title: 'Cafeteria', value: 'CFH' },
  { title: 'TV', value: 'TVH' },
  { title: 'Other service stations', value: 'OTF' },
  { title: 'Petrol station', value: 'PTF' },
  { title: 'Any other', value: 'AOF' },
  { title: 'Estates or land', value: 'ELO' },
  { title: 'Factories', value: 'FTM' },
  { title: 'Manufacturing units', value: 'MFM' },
  { title: 'Small scale manufacturing', value: 'SSM' },
  { title: 'Warehouses Covered Sheds', value: 'CSW' },
];

export const RentRanges = [
  "1000-5000", "5000-10000", "11000-15000", "16000-20000", "21000-30000", "31000-40000", "41000-50000"
]

export const TENANT_MENU = [
  { title: 'Unit Profile', link: '/tenant' },
  { title: 'My Profile', link: '/tenant/my-profile' },
    { title: 'Search', link: '/tenant/search' },

]

export const UNIT_IMAGE_MAP: Record<string, string> = {
  Shop: 'shop.jpeg',
  Basement: 'basement.jpeg',
  Warehouse: 'warehouse.jpeg',
  Room: 'room.jpeg',
  Facility: 'facility.jpeg',
  Godown: 'godown.jpeg',
  Hall: 'hall.jpeg',
  OpenSpace: 'open space.jpeg',
  OpenPlot: 'open plot.jpeg',
  Villa: 'villa.jpeg',
  Penthouse: 'penthouse.jpeg',
  Studio: 'studio.jpeg',
  Studioflat: 'studio.jpeg',
  Market: 'market.jpeg',
  Flat: 'flat.jpeg',
};

export const PROPERTY_IMAGE_MAP: Record<string, string> = {
  'Small Commercial': 'small_commercial.jpeg',
  'Large Commercial': 'large_commercial.jpeg',
  Residential: 'resendential.jpeg',
};

export function getUnitImage(unitType?: string): string {
  return UNIT_IMAGE_MAP[unitType ?? ''] ?? 'placeholder.jpg';
}

export function getPropertyImage(propertyCategory?: string): string {
  return PROPERTY_IMAGE_MAP[propertyCategory ?? ''] ?? 'placeholder.jpg';
}

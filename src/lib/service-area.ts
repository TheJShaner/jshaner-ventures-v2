// One list for the service-area page and the business schema. Keep it equal to the Google Business Profile service area.
export const towns = ["Muncy", "Montoursville", "Williamsport"];
export const counties = ["Lycoming", "Clinton", "Union", "Northumberland", "Montour", "Columbia", "Sullivan", "Snyder"];

export const areaServed = [
  ...towns.map((name) => ({ "@type": "City", name: `${name}, PA` })),
  ...counties.map((name) => ({ "@type": "AdministrativeArea", name: `${name} County, PA` })),
];

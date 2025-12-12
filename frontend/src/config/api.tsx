const baseUrlEndPoint = (url: string) => {
  return `http://localhost:3001/api/${url}`;
};

export const api = {
  consignment: baseUrlEndPoint("consignments"),
  locations: baseUrlEndPoint("locations"),
};

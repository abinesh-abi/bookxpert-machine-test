export function updateQueryParam(
  query: string,
  paramName: string,
  newValue: string | number
): string {
  let params = new URLSearchParams(query);
  // if (params.has(paramName)) {
  params.set(paramName, String(newValue));
  // }
  return "?" + params.toString();
}

export function deleteQueryParam(query: string, paramName: string): string {
  let params = new URLSearchParams(query);

  // if (params.has(paramName)) {
  params.delete(paramName);
  // }

  return "?" + params.toString();
}

export const STATE_LIST = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Lakshadweep",
  "Delhi",
  "Puducherry",
  "Jammu and Kashmir",
  "Ladakh",
];

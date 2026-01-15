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

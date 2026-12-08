export function validateHostname(hostname: string) {
  const regex = /^[a-zA-Z0-9-]+$/;
  return regex.test(hostname);
}

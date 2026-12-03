/**
 * IP du visiteur, pour les limites de débit.
 * Sur Netlify, x-forwarded-for peut être préfixé par le client : on lit l'en-tête posé par l'hébergeur.
 * Ailleurs (Vercel, local), cet en-tête Netlify serait falsifiable : on ne le lit pas.
 */
export function clientIp(headers: { get(name: string): string | null }): string | null {
  if (process.env.HOSTING === "netlify") {
    const ip = headers.get("x-nf-client-connection-ip");
    if (ip) return ip;
  }
  return headers.get("x-forwarded-for")?.split(",")[0]?.trim() || headers.get("x-real-ip");
}

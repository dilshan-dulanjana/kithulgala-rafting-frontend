/** Called by the browser. Inlined at build time, so it is a Docker build argument. */
export const PUBLIC_API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api/v1";

/** Called by the server over the private network; read at run time. */
export const serverApiUrl = () => process.env.API_INTERNAL_URL || PUBLIC_API_URL;

export const siteUrl = () => (process.env.SITE_URL || "http://localhost:3000").replace(/\/$/, "");

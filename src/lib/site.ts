import { existsSync } from "node:fs";
import path from "node:path";

export function productionOrigin() {
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") return undefined;
  if (process.env.NODE_ENV !== "production" || !process.env.SITE_URL) return undefined;
  const url = new URL(process.env.SITE_URL);
  if (url.hostname === "localhost" || url.hostname.endsWith(".localhost") || url.hostname.startsWith("127.") || url.hostname === "[::1]") {
    return undefined;
  }
  if (url.protocol !== "https:" || url.username || url.password || url.href !== url.origin + "/") {
    throw new Error("SITE_URL must be the HTTPS production origin without a path, credentials, or query.");
  }
  return url;
}

export function resumePath() {
  const file = "/resume/Utkarsh_resume.pdf";
  return existsSync(path.join(process.cwd(), "public", file)) ? file : undefined;
}

import process from "node:process";

/**
 * Server-only runtime configuration.
 * The `.server.ts` suffix ensures Vite never bundles this module into the client build.
 */
export function getServerConfig() {
  return {
    nodeEnv: process.env.NODE_ENV ?? "production",
    siteUrl: process.env.VITE_SITE_URL ?? "http://localhost:3000",
  };
}

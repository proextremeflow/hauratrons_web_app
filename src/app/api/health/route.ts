import { connection } from "next/server";

/**
 * Liveness check for the container health check, the reverse proxy and
 * external uptime monitoring. Returns no user data and touches no database.
 * APP_VERSION (set by the deployment) identifies the running release.
 */
export async function GET() {
  // Evaluate at request time, not at build time.
  await connection();
  return Response.json(
    { status: "ok", version: process.env.APP_VERSION ?? "dev" },
    { headers: { "Cache-Control": "no-store" } },
  );
}

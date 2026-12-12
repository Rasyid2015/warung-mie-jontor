import { sql } from "@/lib/db";

// Memaksa endpoint ini selalu dijalankan saat diminta,
// bukan di-cache saat build.
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    // Query paling sederhana untuk memastikan database merespons.
    await sql`SELECT 1`;
    return Response.json({ status: "ok", database: "connected" });
  } catch {
    return Response.json(
      { status: "error", database: "disconnected" },
      { status: 500 }
    );
  }
}
import { neon } from "@neondatabase/serverless";

// Mengambil alamat database dari environment variable.
// Nilainya TIDAK ditulis di kode, melainkan dibaca dari
// .env.local (lokal) atau pengaturan Vercel (produksi).
const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL belum diatur di environment variable.");
}

// Fungsi sql dipakai untuk menjalankan query dengan tagged template,
// misalnya: await sql`SELECT 1`
export const sql = neon(databaseUrl);
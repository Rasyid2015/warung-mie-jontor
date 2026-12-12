"use server";

import { revalidatePath } from "next/cache";
import { sql } from "@/lib/db";

// Menjamin tabel products ada. Aman dipanggil berulang kali.
export async function ensureTable() {
  await sql`
    CREATE TABLE IF NOT EXISTS products (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      price INTEGER NOT NULL CHECK (price >= 0),
      description TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;

  // Data awal hanya dimasukkan jika tabel masih kosong.
  const rows = await sql`SELECT COUNT(*)::int AS total FROM products`;
  if (rows[0].total === 0) {
    await sql`
      INSERT INTO products (name, price, description) VALUES
        ('Mie Goreng Pedas Jos', 20000, 'Mie goreng dengan cabai pilihan, pedasnya nendang.'),
        ('Mie Pedes Gledek', 35000, 'Mie kuah level pedas tinggi, siap menggelegar.')
    `;
  }
}

// Dipanggil oleh formulir saat tombol "Simpan produk" ditekan.
export async function addProduct(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const price = Number(formData.get("price"));
  const description = String(formData.get("description") ?? "").trim();

  // Validasi sederhana di sisi server.
  if (!name || name.length > 100) return;
  if (!Number.isInteger(price) || price < 0) return;
  if (description.length > 300) return;

  await ensureTable();
  await sql`
    INSERT INTO products (name, price, description)
    VALUES (${name}, ${price}, ${description})
  `;

  revalidatePath("/");
}
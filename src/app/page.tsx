import { sql } from "@/lib/db";
import { addProduct, ensureTable } from "./actions";

export const dynamic = "force-dynamic";

type Product = {
  id: number;
  name: string;
  price: number;
  description: string;
};

function formatRupiah(value: number) {
  return "Rp" + value.toLocaleString("id-ID");
}

export default async function Home() {
  await ensureTable();
  const products = (await sql`
    SELECT id, name, price, description
    FROM products
    ORDER BY id DESC
  `) as Product[];

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      <main className="mx-auto max-w-5xl px-5 py-10">
        <header className="border-b border-neutral-200 pb-6">
          <p className="text-xs tracking-widest text-neutral-500">
            KATALOG PRODUK
          </p>
          <h1 className="mt-1 text-3xl font-bold">Warung Mie Pedes Jontor</h1>
          <p className="mt-1 text-sm text-neutral-600">
                       Mie pedas dengan level yang bikin keringetan. Buka setiap hari, 10.00 sampai 22.00 WIB.
          </p>
        </header>

        <div className="mt-8 grid gap-6 md:grid-cols-[320px_1fr]">
          <section className="h-fit rounded-xl border border-neutral-200 bg-white p-5">
            <h2 className="font-semibold">Tambah produk</h2>
            <p className="text-xs text-neutral-500">
              Data disimpan ke database Postgres.
            </p>

            <form action={addProduct} className="mt-4 space-y-4">
              <div>
                <label htmlFor="name" className="text-sm font-medium">
                  Nama produk
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  maxLength={100}
                  placeholder="Contoh: Mie Pedes Kilat"
                  className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label htmlFor="price" className="text-sm font-medium">
                  Harga (Rp)
                </label>
                                <input
                  id="price"
                  name="price"
                  type="number"
                  required
                  min={500}
                  step={500}
                  placeholder="Contoh: 15000 (tanpa titik)"
                  className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm"
                />
                <p className="mt-1 text-xs text-neutral-500">
                  Ketik angka penuh tanpa titik. Contoh: 14000, bukan 14.
                </p>
              </div>
              <div>
                <label htmlFor="description" className="text-sm font-medium">
                  Deskripsi
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={3}
                  maxLength={300}
                  placeholder="Keterangan singkat produk"
                  className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-md bg-neutral-900 py-2 text-sm font-medium text-white hover:bg-neutral-700"
              >
                Simpan produk
              </button>
            </form>
          </section>

          <section>
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">Daftar produk</h2>
              <span className="text-xs text-neutral-500">
                {products.length} produk
              </span>
            </div>
            <ul className="mt-3 divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white">
              {products.map((p) => (
                <li key={p.id} className="flex items-start justify-between gap-4 p-4">
                  <div>
                    <p className="text-sm font-semibold">{p.name}</p>
                    <p className="text-xs text-neutral-500">{p.description}</p>
                  </div>
                  <p className="whitespace-nowrap text-sm font-semibold">
                    {formatRupiah(p.price)}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <footer className="mt-10 flex flex-col justify-between gap-2 border-t border-neutral-200 pt-4 text-xs text-neutral-500 sm:flex-row">
          <span>Dibuat oleh Muhammad Rasyid Mulya, NIM 241011700911</span>
          <span>Tugas Cloud Computing, di-deploy di Vercel</span>
        </footer>
      </main>
    </div>
  );
}
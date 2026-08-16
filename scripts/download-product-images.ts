import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { getDb } from '../lib/db';

async function main() {
  const dir = path.join(process.cwd(), 'public', 'products');
  await mkdir(dir, { recursive: true });
  const rows = getDb().prepare('SELECT id, image FROM products').all() as { id: string; image: string }[];
  const update = getDb().prepare('UPDATE products SET image = ?, updated_at = ? WHERE id = ?');
  let ok = 0;
  let skip = 0;
  for (const row of rows) {
    if (!row.image?.startsWith('http')) {
      skip += 1;
      continue;
    }
    const ext = path.extname(new URL(row.image).pathname) || '.jpg';
    const file = `${row.id}${ext}`;
    const dest = path.join(dir, file);
    try {
      const res = await fetch(row.image);
      if (!res.ok) throw new Error(String(res.status));
      await writeFile(dest, Buffer.from(await res.arrayBuffer()));
      update.run(`/products/${file}`, new Date().toISOString(), row.id);
      ok += 1;
      if (ok % 50 === 0) console.log(`downloaded ${ok}/${rows.length}`);
    } catch (err) {
      console.warn('fail', row.id, err instanceof Error ? err.message : err);
    }
  }
  console.log({ ok, skip, total: rows.length });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

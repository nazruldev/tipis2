import { ensureDefaultAdmin } from '../lib/auth';
import { seedProductsFromJson } from '../lib/catalog';

async function main() {
  ensureDefaultAdmin();
  const result = await seedProductsFromJson(true);
  console.log(result);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

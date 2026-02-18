export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    const fs = await import('fs');
    const path = await import('path');
    const { activeUsersGauge, activeProductsGauge } = await import('./lib/metrics');

    try {
      const usersPath = path.join(process.cwd(), 'data', 'users.json');
      const users = JSON.parse(fs.readFileSync(usersPath, 'utf-8'));
      activeUsersGauge.set(users.length);
    } catch {
      activeUsersGauge.set(0);
    }

    try {
      const productsPath = path.join(process.cwd(), 'data', 'products.json');
      const products = JSON.parse(fs.readFileSync(productsPath, 'utf-8'));
      activeProductsGauge.set(products.length);
    } catch {
      activeProductsGauge.set(0);
    }
  }
}

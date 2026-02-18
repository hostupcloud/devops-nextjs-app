import { Registry, collectDefaultMetrics, Counter, Histogram, Gauge } from 'prom-client';

const globalForMetrics = globalThis as unknown as {
  __metricsRegistry?: Registry;
  __httpRequestsTotal?: Counter;
  __httpRequestDuration?: Histogram;
  __activeUsersGauge?: Gauge;
  __activeProductsGauge?: Gauge;
};

export const registry = globalForMetrics.__metricsRegistry ?? new Registry();

if (!globalForMetrics.__metricsRegistry) {
  collectDefaultMetrics({ register: registry });
  globalForMetrics.__metricsRegistry = registry;
}

export const httpRequestsTotal =
  globalForMetrics.__httpRequestsTotal ??
  new Counter({
    name: 'http_requests_total',
    help: 'Total number of HTTP requests',
    labelNames: ['method', 'route', 'status_code'] as const,
    registers: [registry],
  });
globalForMetrics.__httpRequestsTotal = httpRequestsTotal;

export const httpRequestDuration =
  globalForMetrics.__httpRequestDuration ??
  new Histogram({
    name: 'http_request_duration_seconds',
    help: 'Duration of HTTP requests in seconds',
    labelNames: ['method', 'route', 'status_code'] as const,
    buckets: [0.005, 0.01, 0.025, 0.05, 0.1, 0.25, 0.5, 1, 2.5, 5, 10],
    registers: [registry],
  });
globalForMetrics.__httpRequestDuration = httpRequestDuration;

export const activeUsersGauge =
  globalForMetrics.__activeUsersGauge ??
  new Gauge({
    name: 'app_active_users_total',
    help: 'Current number of users in the system',
    registers: [registry],
  });
globalForMetrics.__activeUsersGauge = activeUsersGauge;

export const activeProductsGauge =
  globalForMetrics.__activeProductsGauge ??
  new Gauge({
    name: 'app_active_products_total',
    help: 'Current number of products in the system',
    registers: [registry],
  });
globalForMetrics.__activeProductsGauge = activeProductsGauge;

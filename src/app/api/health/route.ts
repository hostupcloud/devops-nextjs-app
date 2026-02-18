import { NextResponse } from 'next/server';
import { withMetrics } from '@/lib/withMetrics';

// GET /api/health - Health check endpoint (useful for Docker, K8s, Prometheus)
export const GET = withMetrics('/api/health', async () => {
  return NextResponse.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    version: '1.0.0'
  });
});

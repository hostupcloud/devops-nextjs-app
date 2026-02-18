import { NextRequest, NextResponse } from 'next/server';
import { httpRequestsTotal, httpRequestDuration } from './metrics';

type RouteHandler = (
  request: NextRequest,
  context?: any
) => Promise<NextResponse>;

export function withMetrics(route: string, handler: RouteHandler): RouteHandler {
  return async (request: NextRequest, context?: any) => {
    const start = performance.now();
    let statusCode = 500;

    try {
      const response = await handler(request, context);
      statusCode = response.status;
      return response;
    } catch (error) {
      statusCode = 500;
      throw error;
    } finally {
      const duration = (performance.now() - start) / 1000;
      const method = request.method;

      httpRequestsTotal.inc({ method, route, status_code: statusCode });
      httpRequestDuration.observe({ method, route, status_code: statusCode }, duration);
    }
  };
}

import { Request, Response, NextFunction } from 'express';
import crypto from 'crypto';

export interface AppError extends Error {
  statusCode?: number;
  code?: string;
  details?: any;
}

export function errorHandler(
  err: AppError,
  req: Request,
  res: Response,
  _next: NextFunction
): void {
  const correlationId = (req.headers['x-correlation-id'] as string) || crypto.randomUUID();
  const statusCode = err.statusCode || 500;
  const errorCode = err.code || (statusCode === 500 ? 'INTERNAL_SERVER_ERROR' : 'BAD_REQUEST');

  console.error(`[${correlationId}] ❌ Error ${statusCode} on ${req.method} ${req.path}:`, err.message);

  res.status(statusCode).json({
    success: false,
    error: {
      code: errorCode,
      message: statusCode === 500 ? 'An internal agronomic processing error occurred.' : err.message,
      correlationId,
      ...(process.env.NODE_ENV === 'development' ? { stack: err.stack } : {}),
      details: err.details || null,
    },
  });
}

import type { Request, Response } from 'express';
import app from '../server/src/server.js';
import { initDatabase } from '../server/src/db/database.js';

let isDbInitialized = false;

export default async function handler(req: Request, res: Response) {
  if (!isDbInitialized) {
    try {
      await initDatabase();
      isDbInitialized = true;
    } catch (err) {
      console.error('Database initialization error in serverless runtime:', err);
    }
  }

  // Forward request to Express application
  return (app as any)(req, res);
}

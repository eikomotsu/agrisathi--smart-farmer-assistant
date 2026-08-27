import { Router, Response } from 'express';
import crypto from 'crypto';
import { dbRun, dbAll, dbGet } from '../db/database.js';
import { optionalAuthenticateToken, AuthenticatedRequest } from '../security/auth.js';
import { ENV } from '../config/env.js';

export const diseaseRouter = Router();

// GET /api/v1/disease/history
diseaseRouter.get('/history', optionalAuthenticateToken, async (req: AuthenticatedRequest, res: Response, next) => {
  try {
    const userId = req.user?.userId || 'default_demo_user';
    const scans = await dbAll('SELECT * FROM disease_scans WHERE user_id = ? ORDER BY created_at DESC', [userId]);

    // Seed demo scan if empty
    if (scans.length === 0 && userId === 'default_demo_user') {
      const demoScan = {
        id: 'scan-1',
        crop_name: 'Wheat (Triticum aestivum)',
        disease_name: 'Yellow Stripe Rust',
        scientific_name: 'Puccinia striiformis',
        confidence: 96.4,
        severity: 'Moderate',
        summary: 'Yellow pustules arranged in linear stripes along the leaf veins indicating airborne urediniospores infection.',
        created_at: 'Oct 24, 2024',
      };
      await dbRun(
        'INSERT OR IGNORE INTO disease_scans (id, user_id, crop_name, disease_name, scientific_name, confidence, severity, summary, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [demoScan.id, 'default_demo_user', demoScan.crop_name, demoScan.disease_name, demoScan.scientific_name, demoScan.confidence, demoScan.severity, demoScan.summary, demoScan.created_at]
      );
      const seeded = await dbAll('SELECT * FROM disease_scans WHERE user_id = ?', [userId]);
      res.json({ success: true, data: seeded });
      return;
    }

    res.json({ success: true, data: scans });
  } catch (err) {
    next(err);
  }
});

// POST /api/v1/disease/history (Save Diagnosis)
diseaseRouter.post('/history', optionalAuthenticateToken, async (req: AuthenticatedRequest, res: Response, next) => {
  try {
    const userId = req.user?.userId || 'default_demo_user';
    const { cropName, diseaseName, scientificName, confidence, severity, summary, diagnosisMarkdown, imageUrl } = req.body;

    const scanId = `scan_${crypto.randomUUID()}`;
    await dbRun(
      `INSERT INTO disease_scans (id, user_id, crop_name, disease_name, scientific_name, confidence, severity, summary, diagnosis_markdown, image_url)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        scanId,
        userId,
        cropName || 'Identified Crop',
        diseaseName || 'Crop Disease',
        scientificName || '',
        confidence || 95.0,
        severity || 'Moderate',
        summary || '',
        diagnosisMarkdown || '',
        imageUrl || '',
      ]
    );

    const created = await dbGet('SELECT * FROM disease_scans WHERE id = ?', [scanId]);
    res.status(201).json({ success: true, data: created });
  } catch (err) {
    next(err);
  }
});

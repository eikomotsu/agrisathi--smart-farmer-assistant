import { Router, Response } from 'express';
import crypto from 'crypto';
import { dbRun, dbGet } from '../db/database.js';
import { hashPassword, comparePassword, generateToken, authenticateToken, AuthenticatedRequest } from '../security/auth.js';
import { authLimiter } from '../middleware/security.js';

export const authRouter = Router();

// Register new farmer
authRouter.post('/register', authLimiter, async (req, res, next) => {
  try {
    const { email, password, name, phone, village, district, state, landholdingAcres, soilType, kccNumber, preferredLanguage } = req.body;

    if (!email || !password || !name) {
      res.status(400).json({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'Email, password, and farmer name are required.' },
      });
      return;
    }

    // Check if user already exists
    const existing = await dbGet('SELECT id FROM users WHERE email = ?', [email.toLowerCase().trim()]);
    if (existing) {
      res.status(409).json({
        success: false,
        error: { code: 'USER_EXISTS', message: 'An account with this email already exists.' },
      });
      return;
    }

    const userId = `usr_${crypto.randomUUID()}`;
    const passwordHash = await hashPassword(password);

    await dbRun('INSERT INTO users (id, email, password_hash, role) VALUES (?, ?, ?, ?)', [
      userId,
      email.toLowerCase().trim(),
      passwordHash,
      'farmer',
    ]);

    await dbRun(
      `INSERT INTO farmer_profiles (user_id, name, phone, village, district, state, landholding_acres, soil_type, kcc_number, preferred_language)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        userId,
        name,
        phone || '',
        village || 'Nagpur Rural',
        district || 'Nagpur',
        state || 'Maharashtra',
        landholdingAcres || 3.5,
        soilType || 'Black Cotton Soil',
        kccNumber || '',
        preferredLanguage || 'en',
      ]
    );

    const token = generateToken({ userId, email, role: 'farmer' });

    res.status(201).json({
      success: true,
      data: {
        token,
        user: {
          id: userId,
          email,
          role: 'farmer',
          name,
          village: village || 'Nagpur Rural',
          district: district || 'Nagpur',
          state: state || 'Maharashtra',
          landholdingAcres: landholdingAcres || 3.5,
          soilType: soilType || 'Black Cotton Soil',
          preferredLanguage: preferredLanguage || 'en',
        },
      },
    });
  } catch (err) {
    next(err);
  }
});

// Login
authRouter.post('/login', authLimiter, async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'Email and password are required.' },
      });
      return;
    }

    const user = await dbGet<{ id: string; email: string; password_hash: string; role: 'farmer' | 'agronomist' | 'admin' }>(
      'SELECT id, email, password_hash, role FROM users WHERE email = ?',
      [email.toLowerCase().trim()]
    );

    if (!user) {
      res.status(401).json({
        success: false,
        error: { code: 'INVALID_CREDENTIALS', message: 'Invalid email or password.' },
      });
      return;
    }

    const isMatch = await comparePassword(password, user.password_hash);
    if (!isMatch) {
      res.status(401).json({
        success: false,
        error: { code: 'INVALID_CREDENTIALS', message: 'Invalid email or password.' },
      });
      return;
    }

    const profile = await dbGet<any>('SELECT * FROM farmer_profiles WHERE user_id = ?', [user.id]);
    const token = generateToken({ userId: user.id, email: user.email, role: user.role });

    res.json({
      success: true,
      data: {
        token,
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
          name: profile?.name || 'Farmer',
          village: profile?.village || '',
          district: profile?.district || '',
          state: profile?.state || '',
          landholdingAcres: profile?.landholding_acres || 2.5,
          soilType: profile?.soil_type || 'Black Cotton Soil',
          preferredLanguage: profile?.preferred_language || 'en',
        },
      },
    });
  } catch (err) {
    next(err);
  }
});

// Get Current User Profile
authRouter.get('/me', authenticateToken, async (req: AuthenticatedRequest, res: Response, next) => {
  try {
    const userId = req.user!.userId;
    const user = await dbGet<{ id: string; email: string; role: string }>('SELECT id, email, role FROM users WHERE id = ?', [userId]);
    const profile = await dbGet<any>('SELECT * FROM farmer_profiles WHERE user_id = ?', [userId]);

    if (!user) {
      res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'User not found.' } });
      return;
    }

    res.json({
      success: true,
      data: {
        id: user.id,
        email: user.email,
        role: user.role,
        name: profile?.name || '',
        phone: profile?.phone || '',
        village: profile?.village || '',
        district: profile?.district || '',
        state: profile?.state || '',
        landholdingAcres: profile?.landholding_acres || 2.5,
        soilType: profile?.soil_type || 'Black Cotton Soil',
        kccNumber: profile?.kcc_number || '',
        preferredLanguage: profile?.preferred_language || 'en',
      },
    });
  } catch (err) {
    next(err);
  }
});

// Update Profile
authRouter.put('/profile', authenticateToken, async (req: AuthenticatedRequest, res: Response, next) => {
  try {
    const userId = req.user!.userId;
    const { name, phone, village, district, state, landholdingAcres, soilType, kccNumber, preferredLanguage } = req.body;

    await dbRun(
      `UPDATE farmer_profiles 
       SET name = COALESCE(?, name),
           phone = COALESCE(?, phone),
           village = COALESCE(?, village),
           district = COALESCE(?, district),
           state = COALESCE(?, state),
           landholding_acres = COALESCE(?, landholding_acres),
           soil_type = COALESCE(?, soil_type),
           kcc_number = COALESCE(?, kcc_number),
           preferred_language = COALESCE(?, preferred_language)
       WHERE user_id = ?`,
      [name, phone, village, district, state, landholdingAcres, soilType, kccNumber, preferredLanguage, userId]
    );

    res.json({
      success: true,
      message: 'Farmer profile updated successfully.',
    });
  } catch (err) {
    next(err);
  }
});

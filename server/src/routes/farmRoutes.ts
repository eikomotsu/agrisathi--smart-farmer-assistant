import { Router, Response } from 'express';
import crypto from 'crypto';
import { dbRun, dbGet, dbAll } from '../db/database.js';
import { optionalAuthenticateToken, AuthenticatedRequest } from '../security/auth.js';

export const farmRouter = Router();

// GET /api/v1/farm/plots
farmRouter.get('/plots', optionalAuthenticateToken, async (req: AuthenticatedRequest, res: Response, next) => {
  try {
    const userId = req.user?.userId || 'default_demo_user';
    const plots = await dbAll('SELECT * FROM farm_plots WHERE user_id = ? ORDER BY created_at DESC', [userId]);

    // If empty for demo user, provide initial plot
    if (plots.length === 0 && userId === 'default_demo_user') {
      const demoPlots = [
        { id: 'plot-1', name: 'Premium Wheat', variety: 'Sharbati', area: '2.5 Acres', planted_date: 'Oct 12', status: 'Healthy', growth: 65, stage: 'Vegetative', next_task: 'First Top Dressing Urea', yield_forecast: 32 },
        { id: 'plot-2', name: 'Cotton', variety: 'Bt Cotton', area: '1.2 Acres', planted_date: 'Jun 01', status: 'Warning', growth: 85, stage: 'Flowering', next_task: 'Sticky Trap Monitoring', yield_forecast: 18 },
      ];
      for (const dp of demoPlots) {
        await dbRun(
          'INSERT OR IGNORE INTO farm_plots (id, user_id, name, variety, area, planted_date, status, growth, stage, next_task, yield_forecast) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
          [dp.id, 'default_demo_user', dp.name, dp.variety, dp.area, dp.planted_date, dp.status, dp.growth, dp.stage, dp.next_task, dp.yield_forecast]
        );
      }
      const seeded = await dbAll('SELECT * FROM farm_plots WHERE user_id = ?', [userId]);
      res.json({ success: true, data: seeded });
      return;
    }

    res.json({ success: true, data: plots });
  } catch (err) {
    next(err);
  }
});

// POST /api/v1/farm/plots
farmRouter.post('/plots', optionalAuthenticateToken, async (req: AuthenticatedRequest, res: Response, next) => {
  try {
    const userId = req.user?.userId || 'default_demo_user';
    const { name, variety, area, plantedDate, status, stage, nextTask, yieldForecast } = req.body;

    if (!name || !variety || !area) {
      res.status(400).json({ success: false, error: { code: 'VALIDATION_ERROR', message: 'Name, variety, and area are required.' } });
      return;
    }

    const plotId = `plot_${crypto.randomUUID()}`;
    await dbRun(
      `INSERT INTO farm_plots (id, user_id, name, variety, area, planted_date, status, growth, stage, next_task, yield_forecast)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        plotId,
        userId,
        name,
        variety,
        area,
        plantedDate || new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        status || 'Healthy',
        10,
        stage || 'Sowing',
        nextTask || 'Initial Basal Dose Application',
        yieldForecast || 30,
      ]
    );

    const created = await dbGet('SELECT * FROM farm_plots WHERE id = ?', [plotId]);
    res.status(201).json({ success: true, data: created });
  } catch (err) {
    next(err);
  }
});

// PUT /api/v1/farm/plots/:id
farmRouter.put('/plots/:id', optionalAuthenticateToken, async (req: AuthenticatedRequest, res: Response, next) => {
  try {
    const userId = req.user?.userId || 'default_demo_user';
    const plotId = req.params.id;
    const { stage, growth, status, nextTask, yieldForecast } = req.body;

    await dbRun(
      `UPDATE farm_plots
       SET stage = COALESCE(?, stage),
           growth = COALESCE(?, growth),
           status = COALESCE(?, status),
           next_task = COALESCE(?, next_task),
           yield_forecast = COALESCE(?, yield_forecast)
       WHERE id = ? AND user_id = ?`,
      [stage, growth, status, nextTask, yieldForecast, plotId, userId]
    );

    const updated = await dbGet('SELECT * FROM farm_plots WHERE id = ?', [plotId]);
    res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/v1/farm/plots/:id
farmRouter.delete('/plots/:id', optionalAuthenticateToken, async (req: AuthenticatedRequest, res: Response, next) => {
  try {
    const userId = req.user?.userId || 'default_demo_user';
    const plotId = req.params.id;

    await dbRun('DELETE FROM farm_plots WHERE id = ? AND user_id = ?', [plotId, userId]);
    res.json({ success: true, message: 'Plot removed successfully.' });
  } catch (err) {
    next(err);
  }
});

// GET /api/v1/farm/nutrients
farmRouter.get('/nutrients', optionalAuthenticateToken, async (req: AuthenticatedRequest, res: Response, next) => {
  try {
    const userId = req.user?.userId || 'default_demo_user';
    let nutrients = await dbGet('SELECT * FROM soil_nutrients WHERE user_id = ?', [userId]);

    if (!nutrients) {
      await dbRun(
        'INSERT OR IGNORE INTO soil_nutrients (user_id, nitrogen, phosphorus, potassium, ph, organic_carbon, moisture) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [userId, 72, 48, 85, 6.8, 0.65, 42]
      );
      nutrients = await dbGet('SELECT * FROM soil_nutrients WHERE user_id = ?', [userId]);
    }

    res.json({ success: true, data: nutrients });
  } catch (err) {
    next(err);
  }
});

// POST /api/v1/farm/calculate-fertilizer (ICAR Standard Algorithm)
farmRouter.post('/calculate-fertilizer', (req, res) => {
  const { cropName = 'Wheat', landAreaAcres = 2.5, currentNitrogen = 72, currentPhosphorus = 48, currentPotassium = 85 } = req.body;

  // ICAR Standard base recommendations in kg/hectare
  const cropStandards: Record<string, { n: number; p: number; k: number }> = {
    Wheat: { n: 120, p: 60, k: 40 },
    Paddy: { n: 100, p: 50, k: 50 },
    Cotton: { n: 150, p: 60, k: 60 },
    Soybean: { n: 30, p: 60, k: 40 },
    Vegetables: { n: 100, p: 80, k: 80 },
  };

  const std = cropStandards[cropName] || cropStandards.Wheat;
  const hectares = landAreaAcres * 0.404686;

  // Adjustment based on current soil availability (deficit)
  const nFactor = Math.max(0.6, (100 - currentNitrogen) / 50);
  const pFactor = Math.max(0.6, (100 - currentPhosphorus) / 50);
  const kFactor = Math.max(0.6, (100 - currentPotassium) / 50);

  const reqN = std.n * hectares * nFactor;
  const reqP = std.p * hectares * pFactor;
  const reqK = std.k * hectares * kFactor;

  // Commercial bag conversions
  // DAP (18% N, 46% P2O5)
  const dapKg = (reqP / 0.46);
  const dapBags = Math.ceil(dapKg / 50);
  const nFromDap = (dapBags * 50) * 0.18;

  // Remaining Nitrogen from Urea (46% N)
  const remN = Math.max(0, reqN - nFromDap);
  const ureaKg = (remN / 0.46);
  const ureaBags = Math.ceil(ureaKg / 45);

  // MOP (60% K2O)
  const mopKg = (reqK / 0.60);
  const mopBags = Math.ceil(mopKg / 50);

  const zincKg = Math.ceil(10 * hectares);
  const compostTons = parseFloat((2.5 * hectares).toFixed(1));

  res.json({
    success: true,
    data: {
      cropName,
      landAreaAcres,
      hectares: parseFloat(hectares.toFixed(2)),
      commercialBags: {
        ureaBags45kg: ureaBags,
        dapBags50kg: dapBags,
        mopBags50kg: mopBags,
        zincSulphateKg: zincKg,
        organicCompostTons: compostTons,
      },
      schedule: [
        { timing: 'Basal Dose (At Sowing)', instruction: `Apply full DAP (${dapBags} bags), full MOP (${mopBags} bags), and 1/3rd Urea (${Math.ceil(ureaBags / 3)} bags) drilled 5cm below seed.` },
        { timing: '1st Top Dressing (Crown Root Initiation / 21 Days)', instruction: `Apply 1/3rd Urea (${Math.ceil(ureaBags / 3)} bags) followed immediately by first irrigation.` },
        { timing: '2nd Top Dressing (Tillering / 45 Days)', instruction: `Apply remaining Urea (${Math.max(1, ureaBags - 2 * Math.ceil(ureaBags / 3))} bags) with foliar micronutrient spray.` },
      ],
      estimatedCost: (ureaBags * 266) + (dapBags * 1350) + (mopBags * 1700),
    },
  });
});

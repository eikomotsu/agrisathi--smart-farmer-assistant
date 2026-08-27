import { Router } from 'express';
import { dbAll, dbGet } from '../db/database.js';

export const mandiRouter = Router();

// GET /api/v1/mandi/rates
mandiRouter.get('/rates', async (_req, res, next) => {
  try {
    const rates = await dbAll('SELECT * FROM mandi_rates');
    const formatted = rates.map(r => ({
      id: r.id,
      commodity: r.commodity,
      market: r.market,
      state: r.state,
      minPrice: r.min_price,
      maxPrice: r.max_price,
      modalPrice: r.modal_price,
      trend: r.trend,
      change: r.change,
      lastUpdated: r.last_updated,
      history: r.history_json ? JSON.parse(r.history_json) : [],
    }));
    res.json({ success: true, data: formatted });
  } catch (err) {
    next(err);
  }
});

// GET /api/v1/mandi/rates/:id/history
mandiRouter.get('/rates/:id/history', async (req, res, next) => {
  try {
    const rate = await dbGet<any>('SELECT * FROM mandi_rates WHERE id = ?', [req.params.id]);
    if (!rate) {
      res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Commodity not found.' } });
      return;
    }

    res.json({
      success: true,
      data: {
        id: rate.id,
        commodity: rate.commodity,
        market: rate.market,
        history: rate.history_json ? JSON.parse(rate.history_json) : [],
      },
    });
  } catch (err) {
    next(err);
  }
});

import { Router, Response } from 'express';
import crypto from 'crypto';
import { dbRun, dbAll, dbGet } from '../db/database.js';
import { optionalAuthenticateToken, AuthenticatedRequest } from '../security/auth.js';

export const marketRouter = Router();

// GET /api/v1/market/products
marketRouter.get('/products', async (_req, res, next) => {
  try {
    const products = await dbAll('SELECT * FROM products');
    const formatted = products.map(p => ({
      ...p,
      isRentable: p.is_rentable === 1,
      specs: p.specs_json ? JSON.parse(p.specs_json) : [],
    }));
    res.json({ success: true, data: formatted });
  } catch (err) {
    next(err);
  }
});

// GET /api/v1/market/listings (Kisan Direct Sell)
marketRouter.get('/listings', async (_req, res, next) => {
  try {
    const listings = await dbAll('SELECT * FROM farmer_listings ORDER BY created_at DESC');
    const formatted = listings.map(l => ({
      id: l.id,
      farmerName: l.farmer_name,
      commodity: l.commodity,
      variety: l.variety,
      quantityQuintals: l.quantity_quintals,
      expectedPricePerQuintal: l.expected_price,
      location: l.location,
      harvestDate: l.harvest_date,
      phone: l.phone,
      timestamp: l.created_at,
    }));
    res.json({ success: true, data: formatted });
  } catch (err) {
    next(err);
  }
});

// POST /api/v1/market/listings
marketRouter.post('/listings', optionalAuthenticateToken, async (req: AuthenticatedRequest, res: Response, next) => {
  try {
    const userId = req.user?.userId || 'default_demo_user';
    const { farmerName, commodity, variety, quantityQuintals, expectedPricePerQuintal, location, harvestDate, phone } = req.body;

    if (!commodity || !quantityQuintals) {
      res.status(400).json({ success: false, error: { code: 'VALIDATION_ERROR', message: 'Commodity and quantity are required.' } });
      return;
    }

    const listingId = `fl_${crypto.randomUUID()}`;
    await dbRun(
      `INSERT INTO farmer_listings (id, user_id, farmer_name, commodity, variety, quantity_quintals, expected_price, location, harvest_date, phone)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        listingId,
        userId,
        farmerName || 'Farmer',
        commodity,
        variety || 'Standard',
        quantityQuintals,
        expectedPricePerQuintal || 2400,
        location || 'Nagpur Rural',
        harvestDate || 'Nov 15',
        phone || '+91 98765 43210',
      ]
    );

    const created = await dbGet('SELECT * FROM farmer_listings WHERE id = ?', [listingId]);
    res.status(201).json({ success: true, data: created });
  } catch (err) {
    next(err);
  }
});

// POST /api/v1/market/orders
marketRouter.post('/orders', optionalAuthenticateToken, async (req: AuthenticatedRequest, res: Response, next) => {
  try {
    const userId = req.user?.userId || 'default_demo_user';
    const { subtotal, subsidyDiscount, deliveryFee, totalAmount, paymentMethod, address, items } = req.body;

    if (!items || items.length === 0 || !address) {
      res.status(400).json({ success: false, error: { code: 'VALIDATION_ERROR', message: 'Cart items and delivery address are required.' } });
      return;
    }

    const orderId = `ORD-2024-${Math.floor(100000 + Math.random() * 900000)}`;
    const orderDate = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    const estDelivery = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' });

    await dbRun(
      `INSERT INTO orders (id, user_id, subtotal, subsidy_discount, delivery_fee, total_amount, payment_method, status, address_json, items_json, order_date, estimated_delivery)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        orderId,
        userId,
        subtotal || 0,
        subsidyDiscount || 0,
        deliveryFee || 0,
        totalAmount || 0,
        paymentMethod || 'KCC_LOAN',
        'CONFIRMED',
        JSON.stringify(address),
        JSON.stringify(items),
        orderDate,
        estDelivery,
      ]
    );

    res.status(201).json({
      success: true,
      data: {
        orderId,
        status: 'CONFIRMED',
        orderDate,
        estimatedDelivery: estDelivery,
        totalAmount,
        paymentMethod,
      },
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/v1/market/orders
marketRouter.get('/orders', optionalAuthenticateToken, async (req: AuthenticatedRequest, res: Response, next) => {
  try {
    const userId = req.user?.userId || 'default_demo_user';
    const orders = await dbAll('SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC', [userId]);
    const formatted = orders.map(o => ({
      ...o,
      address: JSON.parse(o.address_json),
      items: JSON.parse(o.items_json),
    }));
    res.json({ success: true, data: formatted });
  } catch (err) {
    next(err);
  }
});

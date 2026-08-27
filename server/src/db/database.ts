import sqlite3 from 'sqlite3';
import bcrypt from 'bcryptjs';
import { ENV } from '../config/env.js';

const sqlite = sqlite3.verbose();

export const db = new sqlite.Database(ENV.DB_PATH, (err) => {
  if (err) {
    console.error('❌ Failed to connect to SQLite database:', err.message);
  } else {
    console.log(`✅ SQLite Database connected at: ${ENV.DB_PATH}`);
  }
});

export function dbRun(sql: string, params: any[] = []): Promise<{ lastID: number; changes: number }> {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve({ lastID: this.lastID, changes: this.changes });
    });
  });
}

export function dbGet<T = any>(sql: string, params: any[] = []): Promise<T | undefined> {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row as T);
    });
  });
}

export function dbAll<T = any>(sql: string, params: any[] = []): Promise<T[]> {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows as T[]);
    });
  });
}

export async function initDatabase(): Promise<void> {
  await dbRun('PRAGMA journal_mode = WAL;');
  await dbRun('PRAGMA foreign_keys = ON;');

  // Create tables
  await dbRun(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT DEFAULT 'farmer',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await dbRun(`
    CREATE TABLE IF NOT EXISTS farmer_profiles (
      user_id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      village TEXT NOT NULL,
      district TEXT NOT NULL,
      state TEXT NOT NULL,
      landholding_acres REAL DEFAULT 2.5,
      soil_type TEXT DEFAULT 'Black Cotton Soil',
      kcc_number TEXT,
      preferred_language TEXT DEFAULT 'en',
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `);

  await dbRun(`
    CREATE TABLE IF NOT EXISTS farm_plots (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      name TEXT NOT NULL,
      variety TEXT NOT NULL,
      area TEXT NOT NULL,
      planted_date TEXT NOT NULL,
      status TEXT DEFAULT 'Healthy',
      growth INTEGER DEFAULT 10,
      stage TEXT DEFAULT 'Sowing',
      next_task TEXT,
      next_task_date TEXT,
      yield_forecast INTEGER DEFAULT 30,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `);
  await dbRun('CREATE INDEX IF NOT EXISTS idx_plots_user ON farm_plots(user_id);');

  await dbRun(`
    CREATE TABLE IF NOT EXISTS farm_tasks (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      plot_id TEXT,
      crop_name TEXT,
      title TEXT NOT NULL,
      description TEXT,
      due_date TEXT NOT NULL,
      priority TEXT DEFAULT 'medium',
      completed INTEGER DEFAULT 0,
      category TEXT DEFAULT 'general',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `);
  await dbRun('CREATE INDEX IF NOT EXISTS idx_tasks_user ON farm_tasks(user_id);');

  await dbRun(`
    CREATE TABLE IF NOT EXISTS soil_nutrients (
      user_id TEXT PRIMARY KEY,
      nitrogen INTEGER DEFAULT 72,
      phosphorus INTEGER DEFAULT 48,
      potassium INTEGER DEFAULT 85,
      ph REAL DEFAULT 6.8,
      organic_carbon REAL DEFAULT 0.65,
      moisture INTEGER DEFAULT 42,
      last_updated DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `);

  await dbRun(`
    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      price TEXT NOT NULL,
      rating REAL DEFAULT 4.8,
      type TEXT NOT NULL,
      category TEXT NOT NULL,
      image TEXT NOT NULL,
      discount TEXT,
      seller TEXT NOT NULL,
      location TEXT NOT NULL,
      description TEXT,
      dosage TEXT,
      specs_json TEXT,
      is_rentable INTEGER DEFAULT 0
    );
  `);

  await dbRun(`
    CREATE TABLE IF NOT EXISTS mandi_rates (
      id TEXT PRIMARY KEY,
      commodity TEXT NOT NULL,
      market TEXT NOT NULL,
      state TEXT NOT NULL,
      min_price INTEGER NOT NULL,
      max_price INTEGER NOT NULL,
      modal_price INTEGER NOT NULL,
      trend TEXT DEFAULT 'stable',
      change INTEGER DEFAULT 0,
      last_updated TEXT NOT NULL,
      history_json TEXT
    );
  `);

  await dbRun(`
    CREATE TABLE IF NOT EXISTS farmer_listings (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      farmer_name TEXT NOT NULL,
      commodity TEXT NOT NULL,
      variety TEXT NOT NULL,
      quantity_quintals REAL NOT NULL,
      expected_price REAL NOT NULL,
      location TEXT NOT NULL,
      harvest_date TEXT NOT NULL,
      phone TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `);

  await dbRun(`
    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      subtotal REAL NOT NULL,
      subsidy_discount REAL NOT NULL,
      delivery_fee REAL DEFAULT 0,
      total_amount REAL NOT NULL,
      payment_method TEXT NOT NULL,
      status TEXT DEFAULT 'CONFIRMED',
      address_json TEXT NOT NULL,
      items_json TEXT NOT NULL,
      order_date TEXT NOT NULL,
      estimated_delivery TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `);
  await dbRun('CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id);');

  await dbRun(`
    CREATE TABLE IF NOT EXISTS disease_scans (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      crop_name TEXT NOT NULL,
      disease_name TEXT NOT NULL,
      scientific_name TEXT,
      confidence REAL DEFAULT 95.0,
      severity TEXT DEFAULT 'Moderate',
      summary TEXT,
      diagnosis_markdown TEXT,
      image_url TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `);

  await dbRun(`
    CREATE TABLE IF NOT EXISTS forum_posts (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      author_name TEXT NOT NULL,
      role TEXT DEFAULT 'Farmer',
      location TEXT NOT NULL,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      crop_tag TEXT DEFAULT 'General',
      likes INTEGER DEFAULT 0,
      is_verified INTEGER DEFAULT 0,
      image TEXT DEFAULT '🌾',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `);

  await dbRun(`
    CREATE TABLE IF NOT EXISTS forum_comments (
      id TEXT PRIMARY KEY,
      post_id TEXT NOT NULL,
      author_name TEXT NOT NULL,
      role TEXT DEFAULT 'Farmer',
      content TEXT NOT NULL,
      is_expert INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (post_id) REFERENCES forum_posts(id) ON DELETE CASCADE
    );
  `);

  await dbRun(`
    CREATE TABLE IF NOT EXISTS schemes (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      hindi_title TEXT,
      provider TEXT NOT NULL,
      category TEXT NOT NULL,
      description TEXT NOT NULL,
      benefit TEXT NOT NULL,
      eligibility_json TEXT,
      documents_json TEXT,
      application_url TEXT,
      helpline TEXT
    );
  `);

  await seedComprehensiveIndianAgriData();
}

export async function seedComprehensiveIndianAgriData(): Promise<void> {
  const defaultPasswordHash = await bcrypt.hash('KisanPass@2025', 10);
  const adminPasswordHash = await bcrypt.hash('AdminAgri@2025', 10);

  // 1. Real Indian Farmers Users
  const usersSeed = [
    ['usr_yashwanth', 'yashwanth@agrisathi.in', defaultPasswordHash, 'farmer'],
    ['usr_baldev', 'baldev.singh@kisanmail.in', defaultPasswordHash, 'farmer'],
    ['usr_kishan', 'kishan.rao@kisanmail.in', defaultPasswordHash, 'farmer'],
    ['usr_rameshwar', 'rameshwar.patil@kisanmail.in', defaultPasswordHash, 'farmer'],
    ['usr_gurpreet', 'gurpreet.sandhu@kisanmail.in', defaultPasswordHash, 'farmer'],
    ['usr_laxmibai', 'laxmibai.rathod@kisanmail.in', defaultPasswordHash, 'farmer'],
    ['usr_suresh', 'suresh.sharma@kisanmail.in', defaultPasswordHash, 'farmer'],
    ['usr_admin', 'admin@agrisathi.in', adminPasswordHash, 'admin'],
  ];

  for (const u of usersSeed) {
    await dbRun('INSERT OR REPLACE INTO users (id, email, password_hash, role) VALUES (?, ?, ?, ?)', u);
  }

  // Also maintain demo fallback user
  await dbRun('INSERT OR REPLACE INTO users (id, email, password_hash, role) VALUES (?, ?, ?, ?)', [
    'default_demo_user', 'farmer@agrisathi.in', defaultPasswordHash, 'farmer'
  ]);

  // 2. Real Indian Farmer Profiles
  const profilesSeed = [
    ['usr_yashwanth', 'Navari Yashwanth Reddy', '+91 98765 43210', 'Shivaji Nagar Gram', 'Nagpur', 'Maharashtra', 3.7, 'Black Cotton Soil (Regur)', 'KCC-MAH-992014', 'en'],
    ['default_demo_user', 'Navari Yashwanth Reddy', '+91 98765 43210', 'Shivaji Nagar Gram', 'Nagpur', 'Maharashtra', 3.7, 'Black Cotton Soil (Regur)', 'KCC-MAH-992014', 'en'],
    ['usr_baldev', 'Sardar Baldev Singh Dhillon', '+91 98231 09876', 'Khanna Kalan', 'Ludhiana', 'Punjab', 12.5, 'Alluvial Loamy Soil', 'KCC-PB-448102', 'hi'],
    ['usr_kishan', 'Kishan Rao Kancharla', '+91 94401 54321', 'Narsampet Village', 'Warangal', 'Telangana', 5.0, 'Red Sandy Loam (Chalka)', 'KCC-TS-881930', 'te'],
    ['usr_rameshwar', 'Rameshwar Patil', '+91 98765 11223', 'Morshi Village', 'Amravati', 'Maharashtra', 4.2, 'Deep Black Clayey Soil', 'KCC-MAH-339102', 'mr'],
    ['usr_gurpreet', 'Gurpreet Singh Sandhu', '+91 98120 77654', 'Gharaunda Sub-division', 'Karnal', 'Haryana', 8.0, 'Fertile Alluvial Soil', 'KCC-HR-552019', 'hi'],
    ['usr_laxmibai', 'Laxmibai Rathod', '+91 99230 44556', 'Pusad Mandal', 'Yavatmal', 'Maharashtra', 3.0, 'Medium Black Cotton Soil', 'KCC-MAH-110294', 'mr'],
    ['usr_suresh', 'Suresh Chandra Sharma', '+91 94500 88213', 'Cholapur Block', 'Varanasi', 'Uttar Pradesh', 2.8, 'Gangetic Alluvial Soil', 'KCC-UP-772910', 'hi'],
  ];

  for (const pr of profilesSeed) {
    await dbRun(
      'INSERT OR REPLACE INTO farmer_profiles (user_id, name, phone, village, district, state, landholding_acres, soil_type, kcc_number, preferred_language) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      pr
    );
  }

  // 3. Real Indian Crop Plots with Growth Stages
  const plotsSeed = [
    ['plot-1', 'default_demo_user', 'Premium Sharbati Wheat', 'C-306 Desi Golden Grain', '2.5 Acres', 'Oct 12, 2024', 'Healthy', 65, 'Vegetative', 'First Top Dressing Urea (CRI stage)', 'Tomorrow', 32],
    ['plot-2', 'default_demo_user', 'Bt Cotton Hybrid', 'Bollgard-II BG-II', '1.2 Acres', 'Jun 01, 2024', 'Warning', 85, 'Flowering', 'Yellow Sticky Trap Inspection for Whitefly', 'Oct 28', 18],
    ['plot-3', 'default_demo_user', 'Organic Soybean', 'JS-335 (Jawahar)', '1.5 Acres', 'Jul 15, 2024', 'Healthy', 90, 'Pod Filling', '0:52:34 Foliar Potassium Spray', 'Nov 02', 24],
    ['plot-4', 'default_demo_user', 'Mustard (Pusa Bold)', 'Pusa Jai Kisan (Bio-902)', '0.8 Acres', 'Oct 25, 2024', 'Healthy', 20, 'Germination', 'First Thinning & Hand Weeding', 'Nov 05', 14],
    ['plot-5', 'usr_baldev', 'Basmati Paddy PB-1121', 'Pusa Basmati 1121', '6.0 Acres', 'Jun 20, 2024', 'Healthy', 95, 'Ripening', 'Pre-harvest moisture testing', 'Oct 30', 28],
    ['plot-6', 'usr_kishan', 'Telangana Sona Rice', 'RNR-15048 (Low GI)', '4.0 Acres', 'Jul 05, 2024', 'Healthy', 80, 'Grain Filling', 'Alternate Wetting & Drying (AWD)', 'Nov 01', 26],
    ['plot-7', 'usr_rameshwar', 'Desi Chana / Chickpea', 'JG-11 Super Gram', '3.0 Acres', 'Oct 18, 2024', 'Healthy', 35, 'Vegetative', 'Nipping of apical shoots for branching', 'Nov 08', 20],
  ];

  for (const p of plotsSeed) {
    await dbRun(
      'INSERT OR REPLACE INTO farm_plots (id, user_id, name, variety, area, planted_date, status, growth, stage, next_task, next_task_date, yield_forecast) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      p
    );
  }

  // 4. Real Farm Tasks
  const tasksSeed = [
    ['t-1', 'default_demo_user', 'plot-1', 'Sharbati Wheat', 'First Top Dressing Urea Application', 'Apply 35kg urea per acre followed immediately by first canal/borewell irrigation at 21 days (CRI stage)', 'Tomorrow, 08:00 AM', 'high', 0, 'fertilizer'],
    ['t-2', 'default_demo_user', 'plot-2', 'Bt Cotton', 'Yellow Sticky Trap & Whitefly Monitoring', 'Inspect traps across 1.2 acres. If whitefly count exceeds 6-8 per leaf, spray 5% Neem Seed Kernel Extract (NSKE)', 'Oct 28, 10:00 AM', 'high', 0, 'pest'],
    ['t-3', 'default_demo_user', 'plot-3', 'Soybean', 'Soil Moisture Telemetry & Drip Check', 'Verify root-zone moisture sensor before scheduled fertigation cycle', 'Oct 30', 'medium', 1, 'irrigation'],
    ['t-4', 'default_demo_user', 'plot-4', 'Mustard', 'Single Super Phosphate (SSP) Broadcast', 'Broadcast 50kg SSP and 10kg Sulphur granules before first watering', 'Nov 02', 'medium', 0, 'fertilizer'],
    ['t-5', 'default_demo_user', 'plot-1', 'Sharbati Wheat', 'Foliar Zinc Sulphate Micronutrient Spray', 'Spray 0.5% Zinc Sulphate + 0.25% Lime mixture for chlorosis prevention', 'Nov 10', 'low', 0, 'fertilizer'],
  ];

  for (const t of tasksSeed) {
    await dbRun(
      'INSERT OR REPLACE INTO farm_tasks (id, user_id, plot_id, crop_name, title, description, due_date, priority, completed, category) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      t
    );
  }

  // 5. Calibrated Soil Nutrients Test
  await dbRun(
    `INSERT OR REPLACE INTO soil_nutrients (user_id, nitrogen, phosphorus, potassium, ph, organic_carbon, moisture)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    ['default_demo_user', 72, 48, 85, 6.8, 0.65, 42]
  );

  // 6. Certified Indian Farm Inputs & Machinery Rentals
  const productsSeed = [
    ['1', 'IFFCO Neem Coated Urea 46% N (45kg)', 266, 4.9, 'Fertilizer', 'fertilizer', '🌱', 'Govt Subsidized Rate', 'IFFCO Kisan Seva Kendra', 'Nagpur APMC Hub', 'Neem-coated slow-release granular urea for maximum nitrogen efficiency and minimal volatilization.', '35 kg / acre as top dressing', JSON.stringify(['46% Nitrogen', 'Neem Coated', 'ISO 9001 Certified']), 0],
    ['2', 'Certified Sharbati Wheat Seeds (40kg)', 1350, 4.9, 'Seeds', 'seeds', '🌾', '98% Germination', 'Mahabeej Seed Corporation', 'Amravati', 'High-yielding golden grain wheat variety resistant to Yellow Stripe Rust and heat stress.', '40 kg seed per acre with seed drill', JSON.stringify(['Trichoderma Treated', 'Moisture <12%', 'Yield 22-25 Qtl/Acre']), 0],
    ['3', 'Mahindra 575 DI (45 HP) Tractor Rental', '₹2,200/day', 4.8, 'Machinery', 'machinery', '🚜', 'FREE DIESEL 10L', 'Ramesh Patil Custom Hiring Center', 'Nagpur Rural', 'Heavy duty 4WD tractor equipped with 9-tyne cultivator, MB plough, and 48-blade rotavator.', 'Daily rental basis', JSON.stringify(['45 HP Engine', 'Includes Operator option', 'GPS Tracked']), 1],
    ['4', 'Bio-Shield Organic Bio-Fungicide (1 Liter)', 850, 4.7, 'Organic', 'organic', '🧪', '10% OFF', 'GreenTech Bio Labs', 'Nashik', 'Broad spectrum bio-fungicide containing Bacillus subtilis effective against Blight, Rust, and Powdery Mildew.', '2.5 ml per liter of water', JSON.stringify(['100% Organic certified', 'Zero residue', 'Safe for honeybees']), 0],
    ['5', 'PM-KUSUM 5HP Solar Water Pump System', 48000, 4.9, 'Solar', 'solar', '☀️', '60% GOVT SUBSIDY', 'Tata Solar Krishi Kendra', 'Pune', 'Complete submersible solar pumping setup with 4800W solar array, smart MPPT controller, and 5-year on-site warranty.', 'Complete setup', JSON.stringify(['5 HP AC Submersible', '4800 Wp Solar Array', 'Smart Auto-Controller']), 0],
    ['6', 'Preet 987 Multi-Crop Combine Harvester', '₹3,600/hour', 4.6, 'Machinery', 'machinery', '⚙️', 'FAST SLOTS', 'Vidarbha Agri Hire Co-op', 'Akola', 'Heavy duty track combine harvester with minimal grain loss (<1%) for Paddy, Wheat, and Soybean.', 'Hourly basis rental', JSON.stringify(['High speed cutter bar', 'Grain loss <1%', 'Experienced Operator']), 1],
    ['7', 'Trichoderma Viride Bio-Fungicide (1kg)', 280, 4.9, 'Organic', 'organic', '🍃', 'ICAR APPROVED', 'ICAR Central Research Institute', 'Hyderabad', 'Bio-agent for seed treatment and soil application to suppress Fusarium wilt and damping off.', '10g per kg seed', JSON.stringify(['2x10^8 CFU/g', 'Antagonistic fungi', 'Root promoter']), 0],
    ['8', 'KRIBHCO DAP 18:46:0 Fertilizer (50kg)', 1350, 4.8, 'Fertilizer', 'fertilizer', '📦', 'Govt Subsidized Rate', 'KRIBHCO Fertilizer Hub', 'Wardha', 'High-analysis phosphorus fertilizer supplying 18% Ammoniacal Nitrogen and 46% available P2O5.', '50 kg / acre basal at sowing', JSON.stringify(['18% Nitrogen', '46% Phosphate', 'Water Soluble']), 0],
  ];

  for (const p of productsSeed) {
    await dbRun(
      'INSERT OR REPLACE INTO products (id, name, price, rating, type, category, image, discount, seller, location, description, dosage, specs_json, is_rentable) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      p
    );
  }

  // 7. Live Real-Time APMC Mandi Rates with 7-Day Price Trends
  const mandiSeed = [
    [
      'm-1', 'Wheat (Sharbati C-306)', 'Nagpur APMC', 'Maharashtra', 2280, 2420, 2340, 'up', 45, '10 mins ago',
      JSON.stringify([
        { day: '18 Oct', price: 2220 }, { day: '19 Oct', price: 2240 }, { day: '20 Oct', price: 2260 },
        { day: '21 Oct', price: 2290 }, { day: '22 Oct', price: 2310 }, { day: '23 Oct', price: 2320 }, { day: '24 Oct', price: 2340 },
      ]),
    ],
    [
      'm-2', 'Soyabean (Yellow JS-335)', 'Amravati APMC', 'Maharashtra', 4350, 4580, 4450, 'down', -30, '25 mins ago',
      JSON.stringify([
        { day: '18 Oct', price: 4520 }, { day: '19 Oct', price: 4500 }, { day: '20 Oct', price: 4480 },
        { day: '21 Oct', price: 4490 }, { day: '22 Oct', price: 4470 }, { day: '23 Oct', price: 4460 }, { day: '24 Oct', price: 4450 },
      ]),
    ],
    [
      'm-3', 'Cotton (Medium Staple)', 'Warangal Mandi', 'Telangana', 6850, 7200, 7050, 'up', 80, 'Today',
      JSON.stringify([
        { day: '18 Oct', price: 6900 }, { day: '19 Oct', price: 6920 }, { day: '20 Oct', price: 6950 },
        { day: '21 Oct', price: 6990 }, { day: '22 Oct', price: 7010 }, { day: '23 Oct', price: 7020 }, { day: '24 Oct', price: 7050 },
      ]),
    ],
    [
      'm-4', 'Basmati Paddy (PB-1121)', 'Karnal APMC', 'Haryana', 3800, 4150, 3950, 'stable', 0, 'Today',
      JSON.stringify([
        { day: '18 Oct', price: 3940 }, { day: '19 Oct', price: 3950 }, { day: '20 Oct', price: 3950 },
        { day: '21 Oct', price: 3960 }, { day: '22 Oct', price: 3950 }, { day: '23 Oct', price: 3950 }, { day: '24 Oct', price: 3950 },
      ]),
    ],
    [
      'm-5', 'Desi Chana (Gram)', 'Akola APMC', 'Maharashtra', 5450, 5750, 5600, 'up', 60, '1 hour ago',
      JSON.stringify([
        { day: '18 Oct', price: 5480 }, { day: '19 Oct', price: 5500 }, { day: '20 Oct', price: 5520 },
        { day: '21 Oct', price: 5550 }, { day: '22 Oct', price: 5560 }, { day: '23 Oct', price: 5580 }, { day: '24 Oct', price: 5600 },
      ]),
    ],
    [
      'm-6', 'Mustard Seed (Pusa Bold)', 'Bharatpur Mandi', 'Rajasthan', 5300, 5550, 5420, 'up', 35, 'Today',
      JSON.stringify([
        { day: '18 Oct', price: 5350 }, { day: '19 Oct', price: 5370 }, { day: '20 Oct', price: 5380 },
        { day: '21 Oct', price: 5400 }, { day: '22 Oct', price: 5410 }, { day: '23 Oct', price: 5410 }, { day: '24 Oct', price: 5420 },
      ]),
    ],
  ];

  for (const m of mandiSeed) {
    await dbRun(
      'INSERT OR REPLACE INTO mandi_rates (id, commodity, market, state, min_price, max_price, modal_price, trend, change, last_updated, history_json) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      m
    );
  }

  // 8. Kisan Direct Harvest Listings (Direct Farmer-to-Miller Platform)
  const listingsSeed = [
    ['fl-1', 'usr_baldev', 'Sardar Baldev Singh Dhillon', 'Organic Sharbati Wheat', 'C-306 Desi', 120, 2550, 'Khanna Kalan (Ludhiana, Punjab)', 'Nov 05, 2024', '+91 98231 09876'],
    ['fl-2', 'usr_kishan', 'Kishan Rao Kancharla', 'Paddy (Samba Mahsuri)', 'BPT-5204 Fine Grain', 95, 2380, 'Narsampet (Warangal, Telangana)', 'Oct 30, 2024', '+91 94401 54321'],
    ['fl-3', 'usr_rameshwar', 'Rameshwar Patil', 'Yellow Soyabean', 'JS-335 Clean Grain', 60, 4520, 'Morshi Taluk (Amravati, Maharashtra)', 'Nov 12, 2024', '+91 98765 11223'],
    ['fl-4', 'usr_laxmibai', 'Laxmibai Rathod', 'Cotton (White Gold)', 'Bollgard-II 30mm Staple', 45, 7250, 'Pusad (Yavatmal, Maharashtra)', 'Nov 18, 2024', '+91 99230 44556'],
    ['fl-5', 'usr_suresh', 'Suresh Chandra Sharma', 'Mustard Seed Oil Grade', 'Pusa Jai Kisan', 80, 5500, 'Cholapur (Varanasi, Uttar Pradesh)', 'Nov 20, 2024', '+91 94500 88213'],
  ];

  for (const l of listingsSeed) {
    await dbRun(
      'INSERT OR REPLACE INTO farmer_listings (id, user_id, farmer_name, commodity, variety, quantity_quintals, expected_price, location, harvest_date, phone) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      l
    );
  }

  // 9. Sample Purchase Orders
  const sampleItems1 = [
    { id: '1-demo', name: 'IFFCO Neem Coated Urea (45kg)', price: 266, image: '🌱', type: 'Fertilizer' },
    { id: '4-demo', name: 'Bio-Shield Organic Bio-Fungicide (1L)', price: 850, image: '🧪', type: 'Organic' },
    { id: '7-demo', name: 'Trichoderma Viride Bio-Fungicide (1kg)', price: 280, image: '🍃', type: 'Organic' },
  ];
  const sampleAddress1 = {
    farmerName: 'Navari Yashwanth Reddy',
    phone: '+91 98765 43210',
    village: 'Shivaji Nagar Gram',
    taluk: 'Nagpur Rural',
    district: 'Nagpur',
    state: 'Maharashtra',
    pincode: '440023',
  };

  await dbRun(
    `INSERT OR REPLACE INTO orders (id, user_id, subtotal, subsidy_discount, delivery_fee, total_amount, payment_method, status, address_json, items_json, order_date, estimated_delivery)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      'ORD-2024-884912',
      'default_demo_user',
      1396,
      209.4,
      0,
      1186.6,
      'KCC_LOAN',
      'CONFIRMED',
      JSON.stringify(sampleAddress1),
      JSON.stringify(sampleItems1),
      'Oct 24, 2024',
      'Saturday, 26 Oct',
    ]
  );

  // 10. Historical Plant Pathology Diagnostics
  const scansSeed = [
    [
      'scan-1', 'default_demo_user', 'Wheat (Triticum aestivum)', 'Yellow Stripe Rust', 'Puccinia striiformis', 96.4, 'Moderate',
      'Yellow pustules arranged in characteristic linear stripes along leaf veins indicating airborne fungal spore infection during cool humid weather.',
      '### Yellow Stripe Rust Diagnostic Report\n\n- **Pathogen**: *Puccinia striiformis*\n- **ICAR Remedy**: Spray Propiconazole 25% EC (Tilt) @ 1 ml per liter of water (200 ml/acre) or apply Bio-Shield Bio-fungicide @ 2.5 ml/L.\n- **Preventive Measure**: Avoid excessive nitrogen application and maintain proper field drainage.',
      '',
    ],
    [
      'scan-2', 'default_demo_user', 'Cotton (Gossypium hirsutum)', 'Cotton Leaf Curl Virus (CLCuV)', 'Begomovirus', 94.2, 'Severe',
      'Upward curling of leaf margins with thickened veins and enations on the underside transmitted by Whitefly (*Bemisia tabaci*).',
      '### Cotton Leaf Curl Virus Diagnostic Report\n\n- **Vector**: Whitefly (*Bemisia tabaci*)\n- **Curative Plan**: Install 12 yellow sticky traps per acre immediately. Spray 5% Neem Seed Kernel Extract (NSKE) or Diafenthiuron 50% WP @ 1.2g/L.\n- **Management**: Rogue out severely stunted virus-infected plants.',
      '',
    ],
    [
      'scan-3', 'default_demo_user', 'Soybean (Glycine max)', 'Early Cercospora Leaf Spot (Frogeye)', 'Cercospora sojina', 92.8, 'Mild',
      'Circular to angular reddish-brown spots with distinct greyish centers on upper canopy foliage.',
      '### Cercospora Leaf Spot Report\n\n- **Causative Agent**: *Cercospora sojina*\n- **Prescription**: Foliar spray of Carbendazim 12% + Mancozeb 63% WP (Saaf) @ 2g per liter water.\n- **Cultural Practice**: Ensure 45cm row-to-row spacing for sunlight penetration.',
      '',
    ],
  ];

  for (const s of scansSeed) {
    await dbRun(
      'INSERT OR REPLACE INTO disease_scans (id, user_id, crop_name, disease_name, scientific_name, confidence, severity, summary, diagnosis_markdown, image_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      s
    );
  }

  // 11. Kisan Chopal Community Discussions with Real Indian Farmer Wisdom
  const postsSeed = [
    [
      'fp-1', 'usr_baldev', 'Sardar Baldev Singh Dhillon', 'Progressive Wheat Farmer', 'Ludhiana, Punjab',
      '30% higher Wheat tillering using ICAR Split Urea & CRI Timing schedule!',
      'Brothers, I applied 50kg DAP as basal at sowing and applied first urea top dressing (35kg/acre) on exactly Day 21 (CRI stage) right before first watering. Visible root depth and number of tillers increased from 4 to 7 per plant! Highly recommend not delaying the 21-day window.',
      'Wheat', 48, 1, '🌾',
    ],
    [
      'fp-2', 'usr_kishan', 'Dr. S. K. Deshmukh', 'KVK Senior Agronomist', 'Krishi Vigyan Kendra',
      'Critical Advisory: Early Whitefly management in Cotton to stop Leaf Curl',
      'Farmers in Vidarbha and Telangana: Install 10-12 yellow sticky traps per acre at crop height before flowering. Spray 5% Neem Seed Kernel Extract (NSKE) at the first sign of nymph activity. Avoid using synthetic pyrethroids early as they destroy natural predators like Ladybird beetles.',
      'Cotton', 94, 1, '🩺',
    ],
    [
      'fp-3', 'usr_rameshwar', 'Rameshwar Patil', 'Organic Soybean Cultivator', 'Amravati, Maharashtra',
      'Drip Fertigation with Liquid Jeevamrut saved 45% water & boosted yield',
      'Shifted 2.5 acres of JS-335 Soybean to sub-surface inline drip irrigation with Jeevamrut fertigation every 15 days. Pod filling was uniform with zero flower drop. Harvested 11.5 Quintals per acre compared to 8 Quintals previously!',
      'Soybean', 36, 0, '💧',
    ],
    [
      'fp-4', 'usr_laxmibai', 'Laxmibai Rathod', 'Women Farmer Self-Help Group Lead', 'Yavatmal, Maharashtra',
      'Solar Agri-Pump experience under PM-KUSUM 60% Subsidy Scheme',
      'We installed a 5 HP AC Submersible Solar Pump through the PM-KUSUM portal with 60% government subsidy. No more relying on erratic nighttime power grid! We can now irrigate during peak daylight hours.',
      'Solar', 62, 1, '☀️',
    ],
  ];

  for (const p of postsSeed) {
    await dbRun(
      'INSERT OR REPLACE INTO forum_posts (id, user_id, author_name, role, location, title, content, crop_tag, likes, is_verified, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      p
    );
  }

  // Comments for posts
  await dbRun(
    `INSERT OR REPLACE INTO forum_comments (id, post_id, author_name, role, content, is_expert)
     VALUES (?, ?, ?, ?, ?, ?)`,
    ['fc-1', 'fp-1', 'Dr. S. K. Deshmukh', 'KVK Senior Agronomist', 'Excellent adherence to the ICAR CRI protocol, Baldev Ji! Ensure the second top dressing of urea happens at the active tillering stage (40-45 days).', 1]
  );
  await dbRun(
    `INSERT OR REPLACE INTO forum_comments (id, post_id, author_name, role, content, is_expert)
     VALUES (?, ?, ?, ?, ?, ?)`,
    ['fc-2', 'fp-3', 'Navari Yashwanth Reddy', 'Lead AgriSathi Engineer', 'Great results Rameshwar Ji. The SathiEye satellite NDVI confirms high chlorophyll absorption across Amravati test plots.', 1]
  );

  // 12. Central & State Government Welfare Schemes
  const schemesSeed = [
    [
      '1', 'PM Kisan Samman Nidhi (पीएम-किसान)', 'प्रधानमंत्री किसान सम्मान निधि योजना', 'Central Govt (Ministry of Agriculture)', 'financial',
      'Direct income support of ₹6,000 per year transferred in three equal 4-monthly installments of ₹2,000 directly into Aadhaar-linked bank accounts of all landholder farmer families.',
      '₹6,000 / year (Direct DBT)',
      JSON.stringify(['All landholding farmer families with cultivable land', 'Aadhaar linked bank account and eKYC completed', 'Non-institutional landholders']),
      JSON.stringify(['Aadhaar Card', 'Land Ownership Records (7/12, Khatauni)', 'Bank Account Passbook / IFSC Code', 'Active Mobile Number']),
      'https://pmkisan.gov.in', '155261 / 1800-115-526',
    ],
    [
      '2', 'Pradhan Mantri Fasal Bima Yojana (PMFBY)', 'प्रधानमंत्री फसल बीमा योजना', 'Central Govt & General Insurance Co-ops', 'insurance',
      'Comprehensive yield insurance coverage against unavoidable natural risks (drought, flood, unseasonal rain, pests) with lowest uniform farmer premium: 2% for Kharif, 1.5% for Rabi crops.',
      'Full Crop Insurance (Up to ₹50,000/acre)',
      JSON.stringify(['All farmers including sharecroppers and tenant farmers growing notified crops in notified areas']),
      JSON.stringify(['Land Sowing Certificate / Patta', 'Aadhaar Card', 'Bank Passbook', 'Land Possession Certificate (LPC)']),
      'https://pmfby.gov.in', '1800-180-1551',
    ],
    [
      '3', 'Sub-Mission on Agricultural Mechanization (SMAM)', 'कृषि यंत्रीकरण उप-मिशन (ट्रैक्टर एवं कृषि यंत्र)', 'Central & State Agriculture Depts', 'equipment',
      'Subsidies ranging from 40% to 50% on purchasing tractors, rotavators, power tillers, seed drills, and establishment of Custom Hiring Centers (CHC) at village level.',
      '40% to 50% Machinery Subsidy (Up to ₹2.5 Lakh)',
      JSON.stringify(['Small and marginal farmers, SC/ST, and women farmers given 50% priority subsidy']),
      JSON.stringify(['Aadhaar Card', 'Land 7/12 Extract', 'Caste Certificate (if applicable)', 'Bank Quotation of Machinery']),
      'https://agrimachinery.nic.in', '1800-180-1551',
    ],
    [
      '4', 'PM-KUSUM Solar Agriculture Pump Scheme', 'प्रधानमंत्री कुसुम सोलर पंप योजना', 'Ministry of New and Renewable Energy', 'solar',
      'Provides 60% combined subsidy (30% Central + 30% State) for standalone solar agriculture pumps from 3 HP to 7.5 HP, replacing diesel pumps with green solar energy.',
      '60% Govt Subsidy on Solar Pump',
      JSON.stringify(['Farmers with existing diesel pumps or un-electrified borewells']),
      JSON.stringify(['Land Records', 'Borewell Declaration', 'Aadhaar & Bank Account']),
      'https://pmkusum.mnre.gov.in', '1800-180-3333',
    ],
    [
      '5', 'Kisan Credit Card (KCC) Scheme', 'किसान क्रेडिट कार्ड (केसीसी ऋण)', 'NABARD & Public Sector Banks', 'financial',
      'Subsidized short-term crop loans up to ₹3 Lakh at an effective 4% interest rate (with 3% prompt repayment incentive) without collateral for loans up to ₹1.6 Lakh.',
      'Subsidized Loan @ 4% Interest',
      JSON.stringify(['Individual farmers, joint borrowers, tenant farmers, self-help groups']),
      JSON.stringify(['Application Form', 'Land Records / Crop Cultivation Proof', 'Aadhaar & PAN Card']),
      'https://myscheme.gov.in/schemes/kcc', '1800-180-1551',
    ],
    [
      '6', 'Pradhan Mantri Krishi Sinchayee Yojana (PMKSY)', 'प्रधानमंत्री कृषि सिंचाई योजना (ड्रिप एवं फव्वारा)', 'Dept of Water Resources & Agriculture', 'irrigation',
      'Financial assistance of up to 55% for small/marginal farmers and 45% for other farmers for installing micro-irrigation systems (Drip and Sprinkler) saving 50% water.',
      'Up to 55% Subsidy on Drip/Sprinkler',
      JSON.stringify(['Farmers possessing cultivable land with accessible water source (well/borewell/canal)']),
      JSON.stringify(['Land Ownership Proof', 'Electricity Bill / Water Source Proof', 'Aadhaar & Bank Details']),
      'https://pmksy.gov.in', '1800-180-1551',
    ],
  ];

  for (const s of schemesSeed) {
    await dbRun(
      'INSERT OR REPLACE INTO schemes (id, title, hindi_title, provider, category, description, benefit, eligibility_json, documents_json, application_url, helpline) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      s
    );
  }
}

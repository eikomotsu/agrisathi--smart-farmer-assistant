import express from 'express';
import { ENV } from './config/env.js';
import { initDatabase, dbGet } from './db/database.js';
import { helmetMiddleware, corsMiddleware, generalApiLimiter } from './middleware/security.js';
import { errorHandler } from './middleware/errorHandler.js';

// Routers
import { authRouter } from './routes/authRoutes.js';
import { farmRouter } from './routes/farmRoutes.js';
import { taskRouter } from './routes/taskRoutes.js';
import { marketRouter } from './routes/marketRoutes.js';
import { mandiRouter } from './routes/mandiRoutes.js';
import { diseaseRouter } from './routes/diseaseRoutes.js';
import { forumRouter } from './routes/forumRoutes.js';
import { schemesRouter } from './routes/schemesRoutes.js';

const app = express();

// Global Middlewares
app.use(helmetMiddleware);
app.use(corsMiddleware);
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use('/api', generalApiLimiter);

// Root Route: Interactive Developer Dashboard & API Explorer
app.get('/', (_req, res) => {
  res.setHeader('Content-Type', 'text/html');
  res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>🌾 AgriSathi Pro — Enterprise Backend Portal</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;800;900&display=swap" rel="stylesheet">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Outfit', -apple-system, sans-serif; }
    body { background: #052e16; color: #f0fdf4; min-height: 100vh; display: flex; flex-direction: column; justify-content: space-between; padding: 2rem 1rem; }
    .container { max-width: 960px; margin: 0 auto; width: 100%; }
    .card { background: rgba(255, 255, 255, 0.05); backdrop-filter: blur(16px); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 28px; padding: 2.5rem; margin-bottom: 2rem; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.4); }
    .header { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem; margin-bottom: 1.5rem; }
    .badge { background: #16a34a; color: white; font-size: 0.75rem; font-weight: 900; text-transform: uppercase; letter-spacing: 0.1em; padding: 0.35rem 0.85rem; border-radius: 999px; }
    h1 { font-size: 2.5rem; font-weight: 900; letter-spacing: -0.03em; color: #ffffff; }
    h1 span { color: #fbbf24; }
    p.subtitle { color: #86efac; font-size: 1rem; margin-top: 0.25rem; font-weight: 500; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin: 2rem 0; }
    .metric { background: rgba(0, 0, 0, 0.25); border: 1px solid rgba(255, 255, 255, 0.06); border-radius: 20px; padding: 1.25rem; }
    .metric-label { font-size: 0.75rem; font-weight: 800; text-transform: uppercase; color: #86efac; letter-spacing: 0.05em; }
    .metric-val { font-size: 1.5rem; font-weight: 900; color: #ffffff; margin-top: 0.25rem; }
    .endpoints { margin-top: 2rem; }
    .endpoint-row { display: flex; align-items: center; justify-content: space-between; padding: 1rem 1.25rem; background: rgba(0, 0, 0, 0.2); border: 1px solid rgba(255, 255, 255, 0.05); border-radius: 16px; margin-bottom: 0.75rem; transition: all 0.2s; }
    .endpoint-row:hover { background: rgba(22, 163, 74, 0.2); border-color: #16a34a; transform: translateY(-2px); }
    .method { font-size: 0.75rem; font-weight: 900; padding: 0.25rem 0.6rem; border-radius: 8px; margin-right: 0.75rem; }
    .get { background: #16a34a; color: white; }
    .post { background: #eab308; color: #000; }
    a.btn { display: inline-flex; align-items: center; gap: 0.5rem; background: #fbbf24; color: #052e16; font-weight: 900; font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.05em; text-decoration: none; padding: 0.85rem 1.5rem; border-radius: 16px; transition: all 0.2s; box-shadow: 0 10px 15px -3px rgba(251, 191, 36, 0.3); }
    a.btn:hover { background: #fde047; transform: translateY(-2px); }
    a.link { color: #86efac; text-decoration: none; font-weight: 700; font-size: 0.85rem; }
    a.link:hover { text-decoration: underline; color: #ffffff; }
    footer { text-align: center; color: #86efac; font-size: 0.85rem; padding-top: 2rem; }
  </style>
</head>
<body>
  <div class="container">
    <div class="card">
      <div class="header">
        <div>
          <div class="badge">Live & Operational</div>
          <h1>🌾 AgriSathi <span>Pro</span> API</h1>
          <p class="subtitle">Next-Gen AI Smart Farmer Assistant — Enterprise RESTful Backend</p>
        </div>
        <a href="/api/docs" class="btn">📑 View OpenAPI Docs</a>
      </div>

      <div class="grid">
        <div class="metric">
          <div class="metric-label">Server Status</div>
          <div class="metric-val" style="color: #4ade80;">● ONLINE</div>
        </div>
        <div class="metric">
          <div class="metric-label">Database</div>
          <div class="metric-val">SQLite WAL</div>
        </div>
        <div class="metric">
          <div class="metric-label">Authentication</div>
          <div class="metric-val">JWT + Bcrypt</div>
        </div>
        <div class="metric">
          <div class="metric-label">Port</div>
          <div class="metric-val">${ENV.PORT}</div>
        </div>
      </div>

      <div class="endpoints">
        <h3 style="font-size: 1.1rem; font-weight: 900; margin-bottom: 1rem; color: #ffffff;">Quick Service Probes & Resources</h3>
        
        <div class="endpoint-row">
          <div>
            <span class="method get">GET</span>
            <span style="font-weight: 700; font-size: 0.95rem;">/api/health</span>
            <span style="font-size: 0.8rem; color: #86efac; margin-left: 0.75rem;">Liveness probe (uptime, memory, status)</span>
          </div>
          <a class="link" href="/api/health" target="_blank">Test ↗</a>
        </div>

        <div class="endpoint-row">
          <div>
            <span class="method get">GET</span>
            <span style="font-weight: 700; font-size: 0.95rem;">/api/ready</span>
            <span style="font-size: 0.8rem; color: #86efac; margin-left: 0.75rem;">Readiness probe (database connectivity)</span>
          </div>
          <a class="link" href="/api/ready" target="_blank">Test ↗</a>
        </div>

        <div class="endpoint-row">
          <div>
            <span class="method get">GET</span>
            <span style="font-weight: 700; font-size: 0.95rem;">/api/docs</span>
            <span style="font-size: 0.8rem; color: #86efac; margin-left: 0.75rem;">OpenAPI 3.0.3 interactive JSON specification</span>
          </div>
          <a class="link" href="/api/docs" target="_blank">Test ↗</a>
        </div>

        <div class="endpoint-row">
          <div>
            <span class="method get">GET</span>
            <span style="font-weight: 700; font-size: 0.95rem;">/api/v1/mandi/rates</span>
            <span style="font-size: 0.8rem; color: #86efac; margin-left: 0.75rem;">Live APMC Mandi rates across Indian hubs</span>
          </div>
          <a class="link" href="/api/v1/mandi/rates" target="_blank">Test ↗</a>
        </div>

        <div class="endpoint-row">
          <div>
            <span class="method get">GET</span>
            <span style="font-weight: 700; font-size: 0.95rem;">/api/v1/market/products</span>
            <span style="font-size: 0.8rem; color: #86efac; margin-left: 0.75rem;">Certified agricultural inputs & rentals</span>
          </div>
          <a class="link" href="/api/v1/market/products" target="_blank">Test ↗</a>
        </div>

        <div class="endpoint-row">
          <div>
            <span class="method get">GET</span>
            <span style="font-weight: 700; font-size: 0.95rem;">/api/v1/schemes</span>
            <span style="font-size: 0.8rem; color: #86efac; margin-left: 0.75rem;">Government agricultural subsidy schemes</span>
          </div>
          <a class="link" href="/api/v1/schemes" target="_blank">Test ↗</a>
        </div>
      </div>
    </div>

    <footer>
      AgriSathi Pro © <a href="https://yashwanthnavari.github.io/yashwanth-portfolio/" target="_blank" style="color: #fbbf24; font-weight: 800; text-decoration: none;">Navari Yashwanth Reddy</a> · Enterprise Precision Agriculture Backend · Built with ❤️
    </footer>
  </div>
</body>
</html>
  `);
});

// Liveness Probe
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'HEALTHY',
    service: 'AgriSathi Enterprise Backend',
    version: '2.0.0',
    uptimeSeconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
    environment: ENV.NODE_ENV,
    memoryUsageMB: Math.round(process.memoryUsage().heapUsed / 1024 / 1024),
  });
});

// Readiness Probe
app.get('/api/ready', async (_req, res) => {
  try {
    await dbGet('SELECT 1');
    res.json({ status: 'READY', database: 'CONNECTED', timestamp: new Date().toISOString() });
  } catch (err: any) {
    res.status(503).json({ status: 'NOT_READY', database: 'DISCONNECTED', error: err.message });
  }
});

// Interactive OpenAPI / Swagger JSON Specification
app.get('/api/docs', (_req, res) => {
  res.json({
    openapi: '3.0.3',
    info: {
      title: 'AgriSathi Pro — Precision Agriculture Backend API',
      version: '2.0.0',
      description: 'Enterprise REST API powering AI Plant Pathology, SathiEye Satellite Telemetry, ICAR Fertilizer Calculations, Kisan Direct Marketplace, and APMC Mandi Rates.',
      contact: {
        name: 'Navari Yashwanth Reddy',
        url: 'https://yashwanthnavari.github.io/yashwanth-portfolio/',
      },
    },
    servers: [
      { url: `http://localhost:${ENV.PORT}/api/v1`, description: 'Local Development Server' },
    ],
    paths: {
      '/auth/register': { post: { summary: 'Register new farmer account', tags: ['Authentication'] } },
      '/auth/login': { post: { summary: 'Authenticate farmer and receive JWT token', tags: ['Authentication'] } },
      '/auth/me': { get: { summary: 'Get current authenticated farmer profile', tags: ['Authentication'] } },
      '/farm/plots': {
        get: { summary: 'List registered crop plots', tags: ['Farm Management'] },
        post: { summary: 'Register new crop plot', tags: ['Farm Management'] },
      },
      '/farm/calculate-fertilizer': { post: { summary: 'Compute ICAR precision NPK dosage', tags: ['Agronomy Engine'] } },
      '/tasks': {
        get: { summary: 'List scheduled daily farm tasks', tags: ['Tasks'] },
        post: { summary: 'Schedule new farm task', tags: ['Tasks'] },
      },
      '/market/products': { get: { summary: 'Catalog of inputs & machinery rentals', tags: ['Marketplace'] } },
      '/market/listings': {
        get: { summary: 'Kisan Direct farmer harvest listings', tags: ['Marketplace'] },
        post: { summary: 'Post harvest for sale', tags: ['Marketplace'] },
      },
      '/market/orders': { post: { summary: 'Place rural agricultural input order', tags: ['Marketplace'] } },
      '/mandi/rates': { get: { summary: 'Live APMC Mandi rates across Indian hubs', tags: ['Mandi Intelligence'] } },
      '/disease/history': { get: { summary: 'Plant pathology scan history', tags: ['Disease Diagnostics'] } },
      '/forum/posts': { get: { summary: 'Kisan Chopal community discussions', tags: ['Community'] } },
      '/schemes': { get: { summary: 'Government agriculture schemes directory', tags: ['Govt Schemes'] } },
    },
  });
});

// Mount V1 API Routers
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/farm', farmRouter);
app.use('/api/v1/tasks', taskRouter);
app.use('/api/v1/market', marketRouter);
app.use('/api/v1/mandi', mandiRouter);
app.use('/api/v1/disease', diseaseRouter);
app.use('/api/v1/forum', forumRouter);
app.use('/api/v1/schemes', schemesRouter);

// Central Error Handler
app.use(errorHandler);

// Server Startup
async function startServer() {
  try {
    await initDatabase();
    const server = app.listen(ENV.PORT, () => {
      console.log(`
🌾 =======================================================
🌾  AGRISATHI PRO — ENTERPRISE BACKEND SERVER READY
🌾  Port: http://localhost:${ENV.PORT}
🌾  Health Probe: http://localhost:${ENV.PORT}/api/health
🌾  OpenAPI Docs: http://localhost:${ENV.PORT}/api/docs
🌾  Database: SQLite (WAL Mode, Relational Foreign Keys)
🌾 =======================================================
      `);
    });

    server.on('error', (err: any) => {
      if (err.code === 'EADDRINUSE') {
        console.warn(`\n⚠️  PORT ${ENV.PORT} IS ALREADY IN USE.`);
        console.warn(`👉 An instance of AgriSathi backend server is already running on port ${ENV.PORT}.`);
        console.warn(`👉 You can continue using http://localhost:${ENV.PORT} or stop the other process first.\n`);
      } else {
        console.error('❌ Server error:', err.message);
      }
    });
  } catch (err: any) {
    console.error('❌ Failed to start AgriSathi backend server:', err.message);
    process.exit(1);
  }
}

// Graceful Termination
process.on('SIGINT', () => {
  console.log('\n🛑 Gracefully shutting down AgriSathi server...');
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\n🛑 Gracefully terminating AgriSathi server...');
  process.exit(0);
});

// Start if run directly
startServer();

export default app;

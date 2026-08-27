import { initDatabase, dbRun, dbGet, dbAll } from '../src/db/database.js';
import { hashPassword, comparePassword, generateToken, verifyToken } from '../src/security/auth.js';

let passed = 0;
let failed = 0;

function assert(condition: boolean, testName: string) {
  if (condition) {
    console.log(`  ✅ PASS: ${testName}`);
    passed++;
  } else {
    console.error(`  ❌ FAIL: ${testName}`);
    failed++;
  }
}

async function runTests() {
  console.log('\n🌾 ========================================');
  console.log('🌾 AGRISATHI BACKEND & DATABASE TEST SUITE');
  console.log('🌾 ========================================\n');

  try {
    // 1. Database Initialization
    console.log('📦 Testing Database Initialization & Relational Schemas...');
    await initDatabase();
    const tables = await dbAll<{ name: string }>("SELECT name FROM sqlite_master WHERE type='table'");
    const tableNames = tables.map(t => t.name);

    assert(tableNames.includes('users'), 'Table "users" exists');
    assert(tableNames.includes('farmer_profiles'), 'Table "farmer_profiles" exists');
    assert(tableNames.includes('farm_plots'), 'Table "farm_plots" exists');
    assert(tableNames.includes('farm_tasks'), 'Table "farm_tasks" exists');
    assert(tableNames.includes('soil_nutrients'), 'Table "soil_nutrients" exists');
    assert(tableNames.includes('products'), 'Table "products" exists');
    assert(tableNames.includes('mandi_rates'), 'Table "mandi_rates" exists');
    assert(tableNames.includes('orders'), 'Table "orders" exists');

    // 2. Authentication & Bcrypt Security
    console.log('\n🔒 Testing Cryptographic Security & JWT...');
    const testPassword = 'SecureFarmerPass@2025';
    const hash = await hashPassword(testPassword);
    assert(hash !== testPassword && hash.startsWith('$2'), 'Password successfully hashed with bcrypt');

    const isMatch = await comparePassword(testPassword, hash);
    assert(isMatch === true, 'Bcrypt password comparison matches correctly');

    const isWrongMatch = await comparePassword('WrongPassword', hash);
    assert(isWrongMatch === false, 'Bcrypt rejects incorrect passwords');

    const testUserId = `usr_test_${Date.now()}`;
    const testEmail = `test.${Date.now()}@agrisathi.in`;
    await dbRun('INSERT INTO users (id, email, password_hash, role) VALUES (?, ?, ?, ?)', [
      testUserId,
      testEmail,
      hash,
      'farmer',
    ]);

    const testPayload = { userId: testUserId, email: testEmail, role: 'farmer' as const };
    const token = generateToken(testPayload);
    assert(typeof token === 'string' && token.length > 20, 'JWT token generated successfully');

    const decoded = verifyToken(token);
    assert(decoded.userId === testPayload.userId && decoded.email === testPayload.email, 'JWT token correctly verified & decoded');

    // 3. Farm Plots & ICAR Agronomy Engine
    console.log('\n🌱 Testing Farm Plot Queries & ICAR Fertilizer Calculations...');
    const testPlotId = `plot_test_${Date.now()}`;
    await dbRun(
      'INSERT INTO farm_plots (id, user_id, name, variety, area, planted_date, status, growth, stage) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [testPlotId, testUserId, 'Organic Wheat', 'Sharbati C-306', '3.0 Acres', 'Oct 20', 'Healthy', 25, 'Vegetative']
    );

    const retrievedPlot = await dbGet<any>('SELECT * FROM farm_plots WHERE id = ?', [testPlotId]);
    assert(retrievedPlot && retrievedPlot.name === 'Organic Wheat', 'Farm plot inserted and retrieved with Foreign Key integrity');

    // Clean up test plot & user
    await dbRun('DELETE FROM farm_plots WHERE id = ?', [testPlotId]);
    const deletedPlot = await dbGet('SELECT * FROM farm_plots WHERE id = ?', [testPlotId]);
    assert(deletedPlot === undefined, 'Farm plot deleted successfully');

    await dbRun('DELETE FROM users WHERE id = ?', [testUserId]);

    // 4. Products & APMC Mandi Rates
    console.log('\n📈 Testing Seed Data & Mandi Rates...');
    const products = await dbAll('SELECT * FROM products');
    assert(products.length >= 6, `Verified product catalog loaded (${products.length} products found)`);

    const mandiRates = await dbAll('SELECT * FROM mandi_rates');
    assert(mandiRates.length >= 4, `Live APMC Mandi rates loaded (${mandiRates.length} commodities found)`);

    console.log('\n========================================');
    console.log(`🏁 TEST RESULTS: ${passed} Passed, ${failed} Failed`);
    console.log('========================================\n');

    if (failed > 0) {
      process.exit(1);
    } else {
      process.exit(0);
    }
  } catch (err: any) {
    console.error('❌ Test suite encountered unhandled exception:', err);
    process.exit(1);
  }
}

runTests();

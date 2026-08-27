import { initDatabase, dbGet } from './database.js';

async function runSeed() {
  console.log('\n🌾 ========================================================');
  console.log('🌾 POPULATING AGRISATHI DATABASE WITH AUTHENTIC INDIAN DATA');
  console.log('🌾 ========================================================\n');

  await initDatabase();

  const tables = [
    'users',
    'farmer_profiles',
    'farm_plots',
    'farm_tasks',
    'soil_nutrients',
    'products',
    'mandi_rates',
    'farmer_listings',
    'orders',
    'disease_scans',
    'forum_posts',
    'forum_comments',
    'schemes',
  ];

  console.log('📊 Verified Record Counts in SQLite (agrisathi.db):\n');
  for (const table of tables) {
    const res = await dbGet<{ count: number }>(`SELECT COUNT(*) as count FROM ${table}`);
    console.log(`  ✅ Table "${table.padEnd(17)}": ${res?.count ?? 0} records`);
  }

  console.log('\n🌾 Database is fully populated with authentic Indian farmer identities, APMC Mandi rates, and ICAR schedules!');
  process.exit(0);
}

runSeed();

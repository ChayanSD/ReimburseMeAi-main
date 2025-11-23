#!/usr/bin/env node

import { neon } from "@neondatabase/serverless";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load .env file if it exists
import { config } from "dotenv";
config();

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.error("❌ DATABASE_URL environment variable not set");
  console.error("Please set your database URL:");
  console.error("export DATABASE_URL='postgresql://username:password@hostname:port/database'");
  process.exit(1);
}

console.log("🚀 ReimburseMe Database Migrations");
console.log("====================================");
console.log("✅ DATABASE_URL is set\n");

const sql = neon(DATABASE_URL);

async function runMigration(filePath, description) {
  console.log(`📊 ${description}...`);
  
  try {
    const sqlContent = readFileSync(filePath, "utf-8");
    
    // Split by semicolons, but preserve DO blocks and other multi-statement constructs
    // For now, we'll execute the entire file as one query
    // Neon serverless supports multiple statements
    await sql(sqlContent);
    
    console.log(`✅ ${description} completed\n`);
    return true;
  } catch (error) {
    console.error(`❌ Error running ${description}:`);
    console.error(error.message);
    if (error.stack) {
      console.error(error.stack);
    }
    return false;
  }
}

async function verifyTables() {
  console.log("🔍 Verifying database schema...");
  
  try {
    const tables = await sql`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
        AND table_name IN ('auth_users', 'receipts', 'reports', 'subscription_usage', 'subscription_events', 'subscription_tiers')
      ORDER BY table_name
    `;
    
    if (tables.length > 0) {
      console.log("✅ Found tables:");
      tables.forEach(table => {
        console.log(`   - ${table.table_name}`);
      });
      console.log("");
      return true;
    } else {
      console.error("❌ No expected tables found");
      return false;
    }
  } catch (error) {
    console.error(`❌ Error verifying tables: ${error.message}`);
    return false;
  }
}

async function main() {
  const bootstrapPath = join(__dirname, "apps/web/db/bootstrap.sql");
  const subscriptionPath = join(__dirname, "apps/web/db/2025_01_28_subscription.sql");
  
  // Run bootstrap migration
  const bootstrapSuccess = await runMigration(bootstrapPath, "Running bootstrap SQL");
  if (!bootstrapSuccess) {
    console.error("❌ Bootstrap migration failed");
    process.exit(1);
  }
  
  // Run subscription migration
  const subscriptionSuccess = await runMigration(subscriptionPath, "Running subscription migration");
  if (!subscriptionSuccess) {
    console.error("❌ Subscription migration failed");
    process.exit(1);
  }
  
  // Verify tables
  const verificationSuccess = await verifyTables();
  if (!verificationSuccess) {
    console.error("❌ Database schema verification failed");
    process.exit(1);
  }
  
  console.log("🎉 Database migrations completed successfully!");
  console.log("");
  console.log("Next steps:");
  console.log("1. Set environment variables in Vercel dashboard");
  console.log("2. Create Stripe products and prices");
  console.log("3. Configure Stripe webhooks");
  console.log("4. Deploy to Vercel");
}

main().catch(error => {
  console.error("❌ Fatal error:", error);
  process.exit(1);
});



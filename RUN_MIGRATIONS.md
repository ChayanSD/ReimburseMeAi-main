# 🗄️ How to Run Database Migrations

This guide will walk you through running the database migrations for ReimburseMe.

---

## **Prerequisites**

1. **PostgreSQL database** (Neon, Supabase, or any PostgreSQL database)
   - See [HOW_TO_GET_DATABASE_URL.md](./HOW_TO_GET_DATABASE_URL.md) for setup instructions
2. **psql** command-line tool installed
   - macOS: Usually pre-installed, or install via Homebrew: `brew install postgresql`
   - Linux: `sudo apt-get install postgresql-client` (Ubuntu/Debian)
   - Windows: Install PostgreSQL from [postgresql.org](https://www.postgresql.org/download/windows/)

---

## **Step 1: Get Your Database URL**

### If Using Neon:
1. Go to [Neon Console](https://console.neon.tech)
2. Select your project
3. Copy the connection string (starts with `postgresql://`)

### If Using Supabase:
1. Go to Supabase Dashboard → Your Project → Settings → Database
2. Copy the connection URI

**Example:**
```
postgresql://username:password@hostname:port/database?sslmode=require
```

---

## **Step 2: Set Environment Variable**

### Option A: Set for Current Terminal Session
```bash
export DATABASE_URL="postgresql://username:password@hostname:port/database"
```

### Option B: Add to .env File (Recommended)
Create a `.env` file in the project root:
```bash
echo 'DATABASE_URL="postgresql://username:password@hostname:port/database"' > .env
```

Then load it:
```bash
export $(cat .env | xargs)
```

---

## **Step 3: Run Migrations**

You have two options:

### **Option A: Use the Deployment Script (Recommended)** ✨

```bash
# Make sure you're in the project root
cd /Users/chukwudiebube/Downloads/ReimburseMe

# Make sure DATABASE_URL is set
export DATABASE_URL="your-database-url-here"

# Run the deployment script
./deploy-production.sh
```

This script will:
1. ✅ Check if DATABASE_URL is set
2. ✅ Run bootstrap.sql (creates all base tables)
3. ✅ Run subscription migration (adds subscription tables)
4. ✅ Verify tables were created
5. ✅ Build the application

### **Option B: Run Migrations Manually**

```bash
# Make sure you're in the project root
cd /Users/chukwudiebube/Downloads/ReimburseMe

# Run bootstrap migration
psql $DATABASE_URL -f apps/web/db/bootstrap.sql

# Run subscription migration
psql $DATABASE_URL -f apps/web/db/2025_01_28_subscription.sql
```

**Or with explicit connection string:**
```bash
psql "postgresql://username:password@hostname:port/database" -f apps/web/db/bootstrap.sql
psql "postgresql://username:password@hostname:port/database" -f apps/web/db/2025_01_28_subscription.sql
```

---

## **Step 4: Verify Migrations**

### Check Tables Were Created

```bash
psql $DATABASE_URL -c "\dt"
```

You should see tables like:
- `auth_users`
- `receipts`
- `reports`
- `company_settings`
- `audit_log`
- `receipts_items`
- `subscription_usage`
- `subscription_events`
- `referral_tracking`
- `subscription_tiers`

### Check Subscription Tiers Were Inserted

```bash
psql $DATABASE_URL -c "SELECT tier_name, display_name, monthly_price_cents FROM subscription_tiers;"
```

Should return:
```
 tier_name | display_name | monthly_price_cents 
-----------+--------------+---------------------
 free      | Free Trial   |                   0
 pro       | Pro           |                 999
 premium   | Premium       |                1499
```

---

## **Troubleshooting**

### Error: `psql: command not found`

**Fix:** Install PostgreSQL client:
- **macOS:** `brew install postgresql`
- **Ubuntu/Debian:** `sudo apt-get install postgresql-client`
- **Windows:** Download from [postgresql.org](https://www.postgresql.org/download/)

### Error: `FATAL: password authentication failed`

**Fix:** Check your database credentials:
```bash
# Verify your DATABASE_URL is correct
echo $DATABASE_URL
```

Make sure the password is URL-encoded if it contains special characters:
- `@` becomes `%40`
- `#` becomes `%23`
- `/` becomes `%2F`

### Error: `FATAL: no pg_hba.conf entry`

**Fix:** This means your database doesn't allow connections from your IP. 
- **Neon:** Check connection settings - may need to allow all IPs
- **Supabase:** Check network restrictions in project settings
- **Self-hosted:** Update `pg_hba.conf` to allow your IP

### Error: `relation "auth_users" already exists`

**Fix:** Tables already exist. You can:
1. **Drop and recreate** (⚠️ **WARNING:** This deletes all data):
   ```bash
   psql $DATABASE_URL -c "DROP SCHEMA public CASCADE; CREATE SCHEMA public;"
   # Then run migrations again
   ```

2. **Skip if exists:** The migrations use `CREATE TABLE IF NOT EXISTS`, so they're safe to run multiple times. Some tables might already exist.

### Error: `database does not exist`

**Fix:** Create the database first:
```bash
# Connect to postgres database (default)
psql "postgresql://username:password@hostname:port/postgres" -c "CREATE DATABASE your_database_name;"
```

---

## **What Each Migration Does**

### `bootstrap.sql`
Creates the core tables:
- `auth_users` - User accounts
- `receipts` - Expense receipts
- `reports` - Generated reports
- `company_settings` - Company information
- `audit_log` - Activity tracking
- `receipts_items` - Receipt line items

### `2025_01_28_subscription.sql`
Adds subscription system:
- Adds subscription columns to `auth_users`
- Creates `subscription_usage` - Usage tracking
- Creates `subscription_events` - Event audit trail
- Creates `referral_tracking` - Referral system
- Creates `subscription_tiers` - Tier configuration
- Inserts tier data (Free, Pro, Premium)
- Creates functions for subscription management

---

## **Running Migrations in Production**

For production deployment (Vercel):

1. **Get production DATABASE_URL** from your database provider
2. **Set it in Vercel** environment variables
3. **Run migrations locally** pointing to production database:
   ```bash
   export DATABASE_URL="your-production-database-url"
   ./deploy-production.sh
   ```

**⚠️ IMPORTANT:** Always test migrations on a staging database first!

---

## **Quick Reference**

```bash
# Set database URL
export DATABASE_URL="postgresql://user:pass@host:port/db"

# Run all migrations (recommended)
./deploy-production.sh

# Or run individually
psql $DATABASE_URL -f apps/web/db/bootstrap.sql
psql $DATABASE_URL -f apps/web/db/2025_01_28_subscription.sql

# Verify tables
psql $DATABASE_URL -c "\dt"

# Check subscription tiers
psql $DATABASE_URL -c "SELECT * FROM subscription_tiers;"
```

---

## **Next Steps**

After running migrations:
1. ✅ Verify tables were created
2. ✅ Set `DATABASE_URL` in Vercel environment variables
3. ✅ Deploy to Vercel (see [VERCEL_SETUP_WALKTHROUGH.md](./VERCEL_SETUP_WALKTHROUGH.md))
4. ✅ Test your application

---

**🎉 Migrations Complete!**

Your database is now ready for ReimburseMe!



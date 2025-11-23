# 🔗 How to Get Your DATABASE_URL

## Quick Guide: Setting Up Your Database Connection

### Option 1: Neon (PostgreSQL) - Recommended ⭐

**Neon** is a serverless PostgreSQL database that's perfect for production apps.

#### Steps:
1. **Sign Up**: Go to https://console.neon.tech and create a free account
2. **Create Project**: Click "New Project"
   - Choose a project name (e.g., "ReimburseMe")
   - Select a region (choose closest to your users)
   - Click "Create Project"
3. **Get Connection String**:
   - In your project dashboard, look for "Connection Details"
   - Click on "Connection string" tab
   - Copy the connection string (it should look like):
     ```
     postgresql://username:password@ep-xxx-xxx.us-east-2.aws.neon.tech/neondb?sslmode=require
     ```
4. **Set as Environment Variable**:
   ```bash
   export DATABASE_URL="postgresql://username:password@ep-xxx-xxx.us-east-2.aws.neon.tech/neondb?sslmode=require"
   ```

**Free Tier**: 512 MB storage, perfect for getting started!

---

### Option 2: Supabase (PostgreSQL)

**Supabase** provides PostgreSQL with additional features like auth and storage.

#### Steps:
1. **Sign Up**: Go to https://supabase.com and create an account
2. **Create Project**: Click "New Project"
   - Enter project name
   - Set database password (save this!)
   - Choose region
   - Click "Create new project"
3. **Get Connection String**:
   - Go to Project Settings → Database
   - Scroll to "Connection string" section
   - Copy the "URI" connection string (starts with `postgresql://`)
4. **Set as Environment Variable**:
   ```bash
   export DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.xxx.supabase.co:5432/postgres"
   ```

**Free Tier**: 500 MB database, 2 GB bandwidth

---

### Option 3: Railway (PostgreSQL)

**Railway** offers easy PostgreSQL hosting with automatic deployments.

#### Steps:
1. **Sign Up**: Go to https://railway.app and sign in with GitHub
2. **Create Project**: Click "New Project"
3. **Add Database**: Click "New" → "Database" → "Add PostgreSQL"
4. **Get Connection String**:
   - Click on your PostgreSQL service
   - Go to "Variables" tab
   - Copy the `DATABASE_URL` value
5. **Set as Environment Variable**:
   ```bash
   export DATABASE_URL="postgresql://postgres:password@containers-us-west-xxx.railway.app:5432/railway"
   ```

**Free Tier**: $5 credit/month

---

### Option 4: Render (PostgreSQL)

**Render** provides managed PostgreSQL databases.

#### Steps:
1. **Sign Up**: Go to https://render.com and create an account
2. **Create Database**: Click "New +" → "PostgreSQL"
   - Enter database name
   - Choose plan (Free tier available)
   - Select region
   - Click "Create Database"
3. **Get Connection String**:
   - After database is created, find "Connection Details"
   - Copy the "Internal Database URL" or "External Database URL"
4. **Set as Environment Variable**:
   ```bash
   export DATABASE_URL="postgresql://username:password@dpg-xxx-xxx.render.com/dbname"
   ```

**Free Tier**: 90 days free, then $7/month

---

### Option 5: AWS RDS (PostgreSQL)

**Amazon RDS** is for enterprise-grade production databases.

#### Steps:
1. **Sign Up**: Go to https://aws.amazon.com/rds/
2. **Create Database**: 
   - Login to AWS Console
   - Navigate to RDS → Create Database
   - Choose PostgreSQL engine
   - Configure settings
   - Create database
3. **Get Connection String**:
   - After database is created, go to "Connectivity & security"
   - Copy the endpoint and use format:
     ```
     postgresql://username:password@your-db-instance.xxx.rds.amazonaws.com:5432/dbname
     ```

**Note**: Requires AWS account and credit card (free tier available)

---

## 🔍 Understanding Your DATABASE_URL

The connection string format is:
```
postgresql://[username]:[password]@[host]:[port]/[database]?[parameters]
```

**Example Breakdown**:
```
postgresql://myuser:mypassword@db.example.com:5432/reimburseme?sslmode=require
│           │      │          │              │    │          │
│           │      │          │              │    │          └─ SSL required
│           │      │          │              │    └─ Database name
│           │      │          │              └─ Port (default: 5432)
│           │      │          └─ Host/Server address
│           │      └─ Password
│           └─ Username
└─ Database type (PostgreSQL)
```

---

## ✅ Verify Your DATABASE_URL

Test your connection string:
```bash
# Set your DATABASE_URL
export DATABASE_URL="your-connection-string-here"

# Test connection (using psql)
psql $DATABASE_URL -c "SELECT version();"

# Or test with Node.js
node -e "const { Pool } = require('pg'); const pool = new Pool({ connectionString: process.env.DATABASE_URL }); pool.query('SELECT NOW()').then(r => { console.log('✅ Connected!', r.rows[0]); pool.end(); }).catch(e => { console.error('❌ Error:', e.message); process.exit(1); });"
```

---

## 🚀 Using DATABASE_URL in Production

### For Vercel Deployment:
1. Go to your Vercel project dashboard
2. Navigate to **Settings** → **Environment Variables**
3. Add new variable:
   - **Name**: `DATABASE_URL`
   - **Value**: Your connection string
   - **Environment**: Production (and Preview/Development if needed)
4. Click **Save**
5. Redeploy your application

### For Local Development:
Create a `.env` file in `apps/web/`:
```bash
# .env file
DATABASE_URL=postgresql://username:password@host:port/database
```

**⚠️ Important**: Never commit `.env` files to GitHub! They're already in `.gitignore`.

---

## 🛠️ Run Database Migrations

Once you have your DATABASE_URL:

```bash
# Set the environment variable
export DATABASE_URL="your-connection-string-here"

# Run the deployment script
./deploy-production.sh
```

This will:
1. Create all necessary tables
2. Set up the subscription system
3. Verify the database schema

---

## 📊 Quick Comparison

| Provider | Free Tier | Best For | Setup Difficulty |
|----------|-----------|----------|------------------|
| **Neon** | ✅ 512 MB | Startups, Production | ⭐ Easy |
| **Supabase** | ✅ 500 MB | Full-stack apps | ⭐ Easy |
| **Railway** | ✅ $5 credit | Quick deployments | ⭐⭐ Medium |
| **Render** | ✅ 90 days | Production apps | ⭐⭐ Medium |
| **AWS RDS** | ✅ 750 hrs/month | Enterprise | ⭐⭐⭐ Advanced |

---

## 🆘 Troubleshooting

### "Connection refused" Error
- Check if your database is running
- Verify firewall rules allow connections
- Ensure you're using the correct host and port

### "Authentication failed" Error
- Double-check username and password
- Verify credentials in your database provider's dashboard

### "SSL required" Error
- Add `?sslmode=require` to your connection string
- Most cloud providers require SSL connections

### Can't Connect from Vercel
- Make sure you're using the **external/public** connection string (not internal)
- Check that your database allows connections from Vercel's IP addresses
- Some providers require you to whitelist IP addresses

---

## 💡 Recommended Setup for ReimburseMe

**For Getting Started**: Use **Neon** (free, easy, fast)
```bash
# 1. Sign up at https://console.neon.tech
# 2. Create project
# 3. Copy connection string
# 4. Set as environment variable
export DATABASE_URL="postgresql://..."
```

**For Production**: Use **Neon** or **Supabase** (both excellent for production)

---

## 📝 Next Steps

After getting your DATABASE_URL:
1. ✅ Set it as an environment variable
2. ✅ Run database migrations: `./deploy-production.sh`
3. ✅ Add to Vercel environment variables
4. ✅ Verify connection: `curl https://reimbursemeai.com/api/health`

**Need Help?** Check `PRODUCTION_SETUP_GUIDE.md` for complete deployment instructions!


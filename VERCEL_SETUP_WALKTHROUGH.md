# 🚀 ReimburseMe Vercel Setup Walkthrough

**Complete Step-by-Step Guide**

This guide will walk you through deploying ReimburseMe to Vercel from start to finish.

---

## 📋 **Prerequisites Checklist**

Before starting, make sure you have:

- [ ] Vercel account (sign up at [vercel.com](https://vercel.com))
- [ ] GitHub account with code pushed to repository
- [ ] Neon database (or PostgreSQL) - [get database URL](./HOW_TO_GET_DATABASE_URL.md)
- [ ] Stripe account with API keys
- [ ] OpenAI API key
- [ ] Domain name (optional, but recommended)

---

## **Step 1: Prepare Your Repository** 🗂️

### 1.1 Push Code to GitHub

```bash
# Make sure all changes are committed
git add .
git commit -m "Prepare for production deployment"
git push origin main
```

### 1.2 Verify Repository Structure

Your repository should have:
- ✅ `vercel.json` - Vercel configuration (already configured)
- ✅ `apps/web/` - Web application directory
- ✅ `apps/web/db/` - Database migration files

---

## **Step 2: Run Database Migrations** 🗄️

### 2.1 Get Your Database URL

If using Neon:
1. Go to [Neon Console](https://console.neon.tech)
2. Select your project
3. Click on your database
4. Copy the connection string (starts with `postgresql://`)

### 2.2 Run Migrations

```bash
# Set your database URL
export DATABASE_URL="postgresql://username:password@hostname:port/database"

# Run migrations
psql $DATABASE_URL -f apps/web/db/bootstrap.sql
psql $DATABASE_URL -f apps/web/db/2025_01_28_subscription.sql
```

**Or use the deployment script:**
```bash
export DATABASE_URL="your-database-url"
./deploy-production.sh
```

✅ **Verify:** Check that tables were created:
```bash
psql $DATABASE_URL -c "\dt"
```

You should see:
- `auth_users`
- `receipts`
- `reports`
- `subscription_usage`
- `subscription_events`
- `subscription_tiers`
- And others...

---

## **Step 3: Connect Repository to Vercel** 🔗

### 3.1 Create New Project

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **"Add New..."** → **"Project"**
3. If prompted, connect your GitHub account
4. Find and select your **ReimburseMe** repository
5. Click **"Import"**

### 3.2 Configure Build Settings

**IMPORTANT:** Don't click Deploy yet! First configure:

1. **Framework Preset:** Select **"Vite"** (or leave blank - auto-detected)
2. **Root Directory:** Click **"Edit"** and set to `apps/web`
3. **Build Command:** `pnpm -C apps/web build`
4. **Output Directory:** `apps/web/build` (React Router v7 outputs to `build/`, not `dist/`)
5. **Install Command:** `pnpm install` (default should work)

**Your settings should look like:**
```
Framework Preset: Vite
Root Directory: apps/web
Build Command: pnpm -C apps/web build
Output Directory: apps/web/build
Install Command: pnpm install
```

**Note:** The `vercel.json` file is already configured at the project root with the correct settings, so Vercel should auto-detect these settings. You can verify them match the above.

### 3.3 Environment Variables (Do This First!)

**Before deploying**, add environment variables:

1. Click **"Environment Variables"** section
2. Add each variable below:

#### **Required Environment Variables:**

| Variable Name | Value | Notes |
|--------------|-------|-------|
| `DATABASE_URL` | `postgresql://...` | Your production database URL |
| `AUTH_SECRET` | `[generate below]` | Must be 32+ characters |
| `AUTH_URL` | `https://your-domain.com` | Your production URL |
| `APP_URL` | `https://your-domain.com` | Same as AUTH_URL |
| `OPENAI_API_KEY` | `sk-proj-...` | Your OpenAI API key |
| `STRIPE_MODE` | `live` or `test` | `test` for testing, `live` for production |
| `STRIPE_SECRET_KEY_LIVE` | `sk_live_...` | Stripe live secret key |
| `STRIPE_SECRET_KEY_TEST` | `sk_test_...` | Stripe test secret key |
| `STRIPE_WEBHOOK_SECRET_LIVE` | `whsec_...` | Set after webhook config |
| `STRIPE_WEBHOOK_SECRET_TEST` | `whsec_...` | Set after webhook config |
| `ADMIN_EMAILS` | `admin@yourdomain.com` | Comma-separated admin emails |
| `NODE_ENV` | `production` | Always set to `production` |

#### **Generate AUTH_SECRET:**

```bash
# Generate a secure random secret (32 characters minimum)
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copy the output and use it as your `AUTH_SECRET` value.

#### **How to Add Variables in Vercel:**

1. Click **"Environment Variables"** section
2. Click **"Add"** next to each variable
3. Enter the **Name** (e.g., `DATABASE_URL`)
4. Enter the **Value**
5. Select **"Production"** environment (and Preview/Development if needed)
6. Click **"Save"**
7. Repeat for all variables

⚠️ **Note:** You can add some variables later (like Stripe webhook secrets), but add the critical ones now.

---

## **Step 4: First Deployment** 🚀

### 4.1 Deploy

1. After setting environment variables, click **"Deploy"**
2. Wait for the build to complete (usually 2-5 minutes)
3. Watch the build logs for any errors

### 4.2 Check Deployment

1. Once deployment completes, you'll see:
   - ✅ **Preview URL:** `https://reimburse-me-abc123.vercel.app`
   - Click on the URL to view your site

2. Test the health endpoint:
   ```bash
   curl https://your-preview-url.vercel.app/api/health
   ```

   Should return:
   ```json
   {
     "status": "healthy",
     "timestamp": "...",
     "services": {
       "database": { "status": "healthy" },
       ...
     }
   }
   ```

### 4.3 Fix Build Errors (If Any)

Common issues:

**Issue:** `Cannot find module 'hono'`
- **Fix:** Make sure `vercel.json` is at the root and `apps/web/package.json` has all dependencies

**Issue:** `DATABASE_URL not found`
- **Fix:** Verify environment variables are set and deployed

**Issue:** Build timeout
- **Fix:** Check `vercel.json` - maxDuration is set to 30 seconds which should be enough

---

## **Step 5: Configure Stripe** 💳

### 5.1 Get Stripe API Keys

1. Go to [Stripe Dashboard](https://dashboard.stripe.com)
2. Navigate to **Developers** → **API keys**
3. Copy your keys:
   - **Publishable key** (for frontend - if needed)
   - **Secret key** (for backend - `STRIPE_SECRET_KEY_LIVE` or `STRIPE_SECRET_KEY_TEST`)

### 5.2 Create Products and Prices

#### Create "ReimburseMe Pro" Product:

1. Go to **Products** → **Add Product**
2. **Name:** `ReimburseMe Pro`
3. **Description:** `Professional expense management with unlimited features`
4. Click **"Save"**

5. **Add Pricing:**
   - Click **"Add another price"**
   - **Price:** `$9.99`
   - **Billing period:** `Monthly`
   - Click **"Save"** and **copy the Price ID** (starts with `price_...`)
   - Add to Vercel as `PRICE_PRO_MONTHLY`

   - Click **"Add another price"** again
   - **Price:** `$99.99`
   - **Billing period:** `Yearly`
   - Click **"Save"** and **copy the Price ID**
   - Add to Vercel as `PRICE_PRO_YEARLY`

#### Create "ReimburseMe Premium" Product:

Repeat the above steps:
- **Name:** `ReimburseMe Premium`
- **Description:** `Premium expense management with team features`
- Monthly price: `$14.99` → Add to `PRICE_PREMIUM_MONTHLY`
- Yearly price: `$149.99` → Add to `PRICE_PREMIUM_YEARLY`

### 5.3 Configure Webhooks

1. Go to **Developers** → **Webhooks** → **Add endpoint**

2. **Endpoint URL:** 
   ```
   https://your-domain.com/api/billing/webhook
   ```
   (Or use your Vercel preview URL for testing)

3. **Events to send:** Select these events:
   - ☑️ `checkout.session.completed`
   - ☑️ `customer.subscription.created`
   - ☑️ `customer.subscription.updated`
   - ☑️ `customer.subscription.deleted`
   - ☑️ `invoice.payment_succeeded`
   - ☑️ `invoice.payment_failed`
   - ☑️ `customer.subscription.trial_will_end`

4. Click **"Add endpoint"**

5. **Copy the Signing secret** (starts with `whsec_...`)

6. **Add to Vercel:**
   - Go to your Vercel project → Settings → Environment Variables
   - Add `STRIPE_WEBHOOK_SECRET_LIVE` with the secret value
   - For testing, also add `STRIPE_WEBHOOK_SECRET_TEST` (you can use test mode endpoint)

7. **Redeploy** your Vercel project after adding webhook secrets

---

## **Step 6: Configure Custom Domain** 🌐

### 6.1 Add Domain to Vercel

1. Go to your Vercel project → **Settings** → **Domains**
2. Enter your domain: `yourdomain.com`
3. Click **"Add"**
4. Also add: `www.yourdomain.com`
5. Vercel will show you the DNS records needed

### 6.2 Configure DNS Records

In your domain registrar (GoDaddy, Namecheap, etc.):

**For Apex Domain (`yourdomain.com`):**
```
Type: A
Name: @
Value: 76.76.21.21
TTL: 300 (or Auto)
```

**For WWW Subdomain:**
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
TTL: 300 (or Auto)
```

### 6.3 Wait for DNS Propagation

1. DNS changes can take 5 minutes to 48 hours (usually 5-15 minutes)
2. Check propagation: `nslookup yourdomain.com`
3. Vercel will automatically provision SSL certificate once DNS is propagated
4. You'll see a ✅ green checkmark in Vercel when ready

### 6.4 Update Environment Variables

After your domain is live:

1. Go to Vercel → Settings → Environment Variables
2. Update `AUTH_URL` to: `https://yourdomain.com`
3. Update `APP_URL` to: `https://yourdomain.com`
4. **Redeploy** the project

---

## **Step 7: Production Verification** ✅

### 7.1 Test Health Endpoint

```bash
curl https://yourdomain.com/api/health
```

Expected response:
```json
{
  "status": "healthy",
  "timestamp": "2025-01-28T...",
  "services": {
    "database": { "status": "healthy" },
    "openai": { "status": "healthy" },
    "key_validation": { "status": "valid" }
  }
}
```

### 7.2 Test Core Features

1. **Homepage:** Visit `https://yourdomain.com`
   - ✅ Should load without errors

2. **User Registration:**
   - Visit `https://yourdomain.com/account/signup`
   - Create a test account
   - ✅ Should create user in database

3. **User Login:**
   - Visit `https://yourdomain.com/account/signin`
   - Sign in with test account
   - ✅ Should redirect to dashboard

4. **Receipt Upload:**
   - Upload a test receipt image
   - ✅ Should process with OCR

5. **Report Generation:**
   - Generate a PDF report
   - ✅ Should download successfully

6. **Subscription Checkout:**
   - Go to pricing page
   - Click "Choose Pro" or "Choose Premium"
   - ✅ Should redirect to Stripe checkout (use test mode!)

### 7.3 Test Admin Dashboard

1. Make sure your email is in `ADMIN_EMAILS`
2. Visit `https://yourdomain.com/admin`
3. ✅ Should show admin dashboard (if you're logged in as admin)
4. ✅ Should show 403 Forbidden if not admin

### 7.4 Test Webhook (Using Stripe CLI)

```bash
# Install Stripe CLI if not installed
# macOS: brew install stripe/stripe-cli/stripe
# Or download from: https://stripe.com/docs/stripe-cli

# Forward webhooks to your local endpoint (for testing)
stripe listen --forward-to https://yourdomain.com/api/billing/webhook

# In another terminal, trigger a test event
stripe trigger checkout.session.completed
```

---

## **Step 8: Final Checklist** 📝

Before going live, verify:

- [ ] Database migrations completed successfully
- [ ] All environment variables set in Vercel
- [ ] Stripe products and prices created
- [ ] Stripe webhooks configured and tested
- [ ] Custom domain added and DNS configured
- [ ] SSL certificate active (automatic on Vercel)
- [ ] Health check endpoint working
- [ ] User registration working
- [ ] User login working
- [ ] Receipt upload working
- [ ] OCR processing working
- [ ] Report generation working
- [ ] Subscription checkout flow working
- [ ] Admin dashboard accessible (admin emails only)
- [ ] Error handling doesn't expose internals
- [ ] HTTPS enforced (automatic on Vercel)

---

## **Step 9: Enable Monitoring** 📊

### 9.1 Vercel Analytics

1. Go to Vercel project → **Analytics** tab
2. Click **"Enable Analytics"**
3. This provides:
   - Page views
   - Function performance
   - Error rates

### 9.2 Error Tracking (Recommended)

Consider adding Sentry:
1. Sign up at [sentry.io](https://sentry.io)
2. Create a new project
3. Install Sentry SDK (not included in codebase yet)
4. Add `SENTRY_DSN` to environment variables

### 9.3 Database Monitoring

If using Neon:
1. Go to Neon Console → **Monitoring**
2. Set up alerts for:
   - High connection count
   - Slow queries
   - Storage usage

---

## **Troubleshooting** 🔧

### Build Fails

**Error:** `Cannot find module 'X'`
- **Fix:** Check `apps/web/package.json` has all dependencies. Vercel should auto-install, but verify.

**Error:** `DATABASE_URL not found`
- **Fix:** Verify environment variables are set for **Production** environment in Vercel

**Error:** Build timeout
- **Fix:** Check `vercel.json` - functions have `maxDuration: 30` seconds

### Deployment Works But Site Doesn't Load

**Issue:** Blank page or errors
- **Check:** Browser console for errors
- **Check:** Vercel function logs (Dashboard → Functions → Logs)
- **Check:** Network tab for failed requests

### Database Connection Failed

**Error:** `Database connection string format...`
- **Fix:** Verify `DATABASE_URL` format: `postgresql://user:password@host:port/dbname`
- **Fix:** Check database allows connections from Vercel IPs

### Stripe Webhook Not Working

**Issue:** Webhooks not received
- **Check:** Webhook URL is correct in Stripe Dashboard
- **Check:** Webhook secret matches in Vercel env vars
- **Test:** Use Stripe CLI to forward events: `stripe listen --forward-to https://yourdomain.com/api/billing/webhook`

### Domain Not Working

**Issue:** DNS not resolving
- **Check:** DNS propagation: `nslookup yourdomain.com`
- **Check:** Records match Vercel's requirements exactly
- **Wait:** DNS can take up to 48 hours (usually 5-15 minutes)

---

## **Quick Reference** 📚

### Vercel Project Settings

```
Framework Preset: Vite
Root Directory: apps/web
Build Command: pnpm -C apps/web build
Output Directory: apps/web/build
Install Command: pnpm install
Node Version: 20.x (auto-detected)
```

### Critical Environment Variables

```
DATABASE_URL=postgresql://...
AUTH_SECRET=[32+ chars, generated]
AUTH_URL=https://yourdomain.com
APP_URL=https://yourdomain.com
OPENAI_API_KEY=sk-proj-...
STRIPE_MODE=live
STRIPE_SECRET_KEY_LIVE=sk_live_...
STRIPE_SECRET_KEY_TEST=sk_test_...
STRIPE_WEBHOOK_SECRET_LIVE=whsec_...
STRIPE_WEBHOOK_SECRET_TEST=whsec_...
ADMIN_EMAILS=admin@yourdomain.com
NODE_ENV=production
```

### DNS Records

```
A Record: @ → 76.76.21.21
CNAME: www → cname.vercel-dns.com
```

---

## **Next Steps After Deployment** 🎯

1. **Set up automated backups** for your database
2. **Configure monitoring alerts** (Vercel, Neon, etc.)
3. **Add comprehensive tests** (unit, integration, E2E)
4. **Set up staging environment** (separate Vercel project)
5. **Implement CI/CD** (GitHub Actions for auto-deployment)
6. **Add user documentation** 
7. **Set up analytics** (Google Analytics, Plausible, etc.)

---

## **Support & Resources** 📞

- **Vercel Docs:** [vercel.com/docs](https://vercel.com/docs)
- **Stripe Docs:** [stripe.com/docs](https://stripe.com/docs)
- **Neon Docs:** [neon.tech/docs](https://neon.tech/docs)
- **Check Logs:** Vercel Dashboard → Functions → Logs
- **Health Check:** `https://yourdomain.com/api/health`

---

**🎉 Congratulations! ReimburseMe is now live on Vercel!**

If you encounter any issues, check the troubleshooting section above or review the deployment logs in Vercel Dashboard.


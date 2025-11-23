# 🚀 ReimburseMe Production Setup Guide

This guide will walk you through making ReimburseMe production-ready step by step.

## Prerequisites

- Vercel account
- Neon database (or any PostgreSQL database)
- Stripe account
- Domain name (reimbursemeai.com)

## Step 1: Database Setup

### 1.1 Get your database URL
If using Neon:
1. Go to [Neon Console](https://console.neon.tech)
2. Create a new project or use existing
3. Copy the connection string (starts with `postgresql://`)

### 1.2 Run database migrations
```bash
# Set your database URL
export DATABASE_URL="postgresql://username:password@hostname:port/database"

# Run the deployment script
./deploy-production.sh
```

Or run manually:
```bash
# Run bootstrap SQL
psql $DATABASE_URL -f apps/web/db/bootstrap.sql

# Run subscription migration
psql $DATABASE_URL -f apps/web/db/2025_01_28_subscription.sql
```

## Step 2: Vercel Deployment

### 2.1 Connect to Vercel
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "New Project"
3. Import your GitHub repository
4. Set the following:
   - **Framework Preset**: Vite
   - **Root Directory**: `apps/web`
   - **Build Command**: `pnpm -C apps/web build`
   - **Output Directory**: `apps/web/build`

### 2.2 Set Environment Variables
In Vercel dashboard, go to Settings → Environment Variables and add:

#### Required Variables
```
DATABASE_URL=postgresql://username:password@hostname:port/database
AUTH_SECRET=your-32-character-random-secret-key
AUTH_URL=https://reimbursemeai.com
APP_URL=https://reimbursemeai.com
OPENAI_API_KEY=sk-proj-your-openai-key
STRIPE_MODE=live
STRIPE_SECRET_KEY_LIVE=sk_live_your-live-key
STRIPE_SECRET_KEY_TEST=sk_test_your-test-key
STRIPE_WEBHOOK_SECRET_LIVE=whsec_your-live-webhook-secret
STRIPE_WEBHOOK_SECRET_TEST=whsec_your-test-webhook-secret
ADMIN_EMAILS=admin@reimbursemeai.com
NODE_ENV=production
```

#### Stripe Price IDs (set after creating products)
```
PRICE_PRO_MONTHLY=price_pro_monthly_999
PRICE_PRO_YEARLY=price_pro_yearly_9999
PRICE_PREMIUM_MONTHLY=price_premium_monthly_1499
PRICE_PREMIUM_YEARLY=price_premium_yearly_14999
```

### 2.3 Deploy
1. Click "Deploy" in Vercel
2. Wait for deployment to complete
3. Note your deployment URL (e.g., `https://reimburse-me-abc123.vercel.app`)

## Step 3: Stripe Configuration

### 3.1 Create Products and Prices
1. Go to [Stripe Dashboard](https://dashboard.stripe.com)
2. Navigate to Products → Create Product

#### Create "ReimburseMe Pro" Product
- **Name**: ReimburseMe Pro
- **Description**: Professional expense management with unlimited features

**Create Monthly Price:**
- **Price**: $9.99
- **Billing period**: Monthly
- **Price ID**: `price_pro_monthly_999` (copy this ID)

**Create Yearly Price:**
- **Price**: $99.99
- **Billing period**: Yearly
- **Price ID**: `price_pro_yearly_9999` (copy this ID)

#### Create "ReimburseMe Premium" Product
- **Name**: ReimburseMe Premium
- **Description**: Premium expense management with team features

**Create Monthly Price:**
- **Price**: $14.99
- **Billing period**: Monthly
- **Price ID**: `price_premium_monthly_1499` (copy this ID)

**Create Yearly Price:**
- **Price**: $149.99
- **Billing period**: Yearly
- **Price ID**: `price_premium_yearly_14999` (copy this ID)

### 3.2 Configure Webhooks
1. Go to Stripe Dashboard → Webhooks
2. Click "Add endpoint"
3. **Endpoint URL**: `https://reimbursemeai.com/api/stripe/webhook`
4. **Events to send**:
   - `checkout.session.completed`
   - `customer.subscription.created`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
   - `invoice.payment_succeeded`
   - `invoice.payment_failed`
   - `customer.subscription.trial_will_end`
5. Click "Add endpoint"
6. Copy the **Signing secret** (starts with `whsec_`)
7. Add to Vercel environment variables as `STRIPE_WEBHOOK_SECRET_LIVE`

## Step 4: Domain Configuration

### 4.1 Configure DNS
In your domain registrar (e.g., Namecheap, GoDaddy), add these DNS records:

```
Type: A
Name: @
Value: 76.76.21.21
TTL: 300

Type: CNAME
Name: www
Value: cname.vercel-dns.com
TTL: 300
```

### 4.2 Add Domain to Vercel
1. Go to Vercel Dashboard → Your Project → Settings → Domains
2. Add `reimbursemeai.com`
3. Add `www.reimbursemeai.com`
4. Wait for DNS propagation (5-10 minutes)
5. SSL certificate will be automatically provisioned

## Step 5: Generate Strong Secrets

### 5.1 Generate AUTH_SECRET
```bash
# Generate a strong 32-character secret
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 5.2 Update Environment Variables
Add the generated `AUTH_SECRET` to your Vercel environment variables.

## Step 6: Final Verification

### 6.1 Test Health Check
```bash
curl https://reimbursemeai.com/api/health
```
Should return:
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

### 6.2 Test Core Features
1. **Homepage**: Visit `https://reimbursemeai.com`
2. **Registration**: Create a new account
3. **Login**: Sign in with the account
4. **Receipt Upload**: Upload a test receipt
5. **OCR Processing**: Verify AI extraction works
6. **Report Generation**: Generate a PDF report
7. **Subscription**: Test the pricing page and checkout

### 6.3 Test Admin Features
1. **Admin Dashboard**: Visit `https://reimbursemeai.com/admin`
2. **Metrics**: Verify metrics display correctly
3. **Anomaly Detection**: Check for any flagged items

## Step 7: Monitoring Setup

### 7.1 Enable Vercel Analytics
1. Go to Vercel Dashboard → Your Project → Analytics
2. Enable Vercel Analytics
3. Monitor function performance and errors

### 7.2 Set Up Error Monitoring (Recommended)
Consider adding Sentry for error tracking:
1. Create account at [Sentry.io](https://sentry.io)
2. Create a new project for ReimburseMe
3. Add Sentry SDK to your project
4. Configure error reporting

### 7.3 Database Monitoring
If using Neon:
1. Go to Neon Console → Monitoring
2. Set up alerts for:
   - High connection count
   - Slow queries
   - Storage usage

## Step 8: Security Verification

### 8.1 Test Security Features
- [ ] All API routes require authentication
- [ ] User data is properly scoped
- [ ] Input validation works on all endpoints
- [ ] Rate limiting is active
- [ ] Error messages don't expose internals
- [ ] HTTPS is enforced
- [ ] Admin access is restricted

### 8.2 Security Headers
Verify these headers are present:
```bash
curl -I https://reimbursemeai.com/api/health
```
Should include:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `X-XSS-Protection: 1; mode=block`
- `Referrer-Policy: strict-origin-when-cross-origin`

## Troubleshooting

### Common Issues

#### Database Connection Failed
- Verify `DATABASE_URL` is correct
- Check database is accessible from Vercel
- Ensure database migrations were run

#### Stripe Webhook Not Working
- Verify webhook URL is correct
- Check webhook secret matches
- Test with Stripe CLI: `stripe listen --forward-to https://reimbursemeai.com/api/stripe/webhook`

#### Environment Variables Not Loading
- Check variable names match exactly
- Ensure variables are set for Production environment
- Redeploy after adding new variables

#### Domain Not Working
- Check DNS propagation: `nslookup reimbursemeai.com`
- Verify domain is added to Vercel
- Wait for SSL certificate (up to 10 minutes)

## Post-Deployment Checklist

- [ ] Database migrations completed
- [ ] Environment variables set in Vercel
- [ ] Stripe products and prices created
- [ ] Stripe webhooks configured
- [ ] DNS records configured
- [ ] Domain added to Vercel
- [ ] SSL certificate active
- [ ] Health check endpoint working
- [ ] Core features tested
- [ ] Admin dashboard accessible
- [ ] Security features verified
- [ ] Monitoring set up

## Support

If you encounter issues:
1. Check the logs in Vercel Dashboard → Functions
2. Verify all environment variables are set correctly
3. Test the health check endpoint
4. Check Stripe webhook logs in Stripe Dashboard

## Next Steps

After successful deployment:
1. Set up automated backups
2. Configure monitoring alerts
3. Add comprehensive testing
4. Set up staging environment
5. Implement CI/CD pipeline

---

**🎉 Congratulations! ReimburseMe is now production-ready!**

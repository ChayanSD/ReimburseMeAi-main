# ✅ ReimburseMe Production Checklist

## 🎯 **IMMEDIATE ACTION REQUIRED**

### 1. Database Setup
- [ ] **Get Database URL** from Neon Console or your PostgreSQL provider
- [ ] **Run Migrations**:
  ```bash
  export DATABASE_URL="your-database-url"
  ./deploy-production.sh
  ```

### 2. Vercel Deployment
- [ ] **Connect Repository** to Vercel
- [ ] **Set Build Settings**:
  - Framework: Vite
  - Root Directory: `apps/web`
  - Build Command: `pnpm -C apps/web build`
  - Output Directory: `apps/web/build`
- [ ] **Add Environment Variables** (see generated values below)

### 3. Stripe Configuration
- [ ] **Create Products** in Stripe Dashboard:
  - ReimburseMe Pro ($9.99/month, $99.99/year)
  - ReimburseMe Premium ($14.99/month, $149.99/year)
- [ ] **Create Webhook**:
  - URL: `https://reimbursemeai.com/api/stripe/webhook`
  - Events: checkout.session.completed, customer.subscription.*, invoice.payment_*
- [ ] **Copy Webhook Secret** to Vercel

### 4. Domain Setup
- [ ] **Configure DNS**:
  - A record: `@` → `76.76.21.21`
  - CNAME: `www` → `cname.vercel-dns.com`
- [ ] **Add Domain** to Vercel project
- [ ] **Wait for SSL** (5-10 minutes)

---

## 🔐 **GENERATED SECRETS**

**AUTH_SECRET**: `be85bb2d185a4888d1d8a29d91d59b60fd1e9af627d71f8655366566d9afe243`

**ADMIN_EMAILS**: `admin@reimbursemeai.com`

---

## 📋 **VERCEL ENVIRONMENT VARIABLES**

Copy these to Vercel Dashboard → Settings → Environment Variables:

```
DATABASE_URL=postgresql://username:password@hostname:port/database
AUTH_SECRET=be85bb2d185a4888d1d8a29d91d59b60fd1e9af627d71f8655366566d9afe243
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
PRICE_PRO_MONTHLY=price_pro_monthly_999
PRICE_PRO_YEARLY=price_pro_yearly_9999
PRICE_PREMIUM_MONTHLY=price_premium_monthly_1499
PRICE_PREMIUM_YEARLY=price_premium_yearly_14999
```

---

## 🧪 **POST-DEPLOYMENT TESTING**

### Health Check
```bash
curl https://reimbursemeai.com/api/health
```
**Expected**: `{"status":"healthy","services":{"database":{"status":"healthy"}...}}`

### Core Features Test
- [ ] **Homepage** loads: `https://reimbursemeai.com`
- [ ] **Registration** works
- [ ] **Login** works
- [ ] **Receipt Upload** works
- [ ] **OCR Processing** works
- [ ] **Report Generation** works (PDF/CSV)
- [ ] **Pricing Page** loads: `https://reimbursemeai.com/pricing`
- [ ] **Subscription Checkout** works
- [ ] **Admin Dashboard** accessible: `https://reimbursemeai.com/admin`

### Security Verification
- [ ] **HTTPS** enforced (automatic on Vercel)
- [ ] **API Authentication** required
- [ ] **User Data Scoping** working
- [ ] **Rate Limiting** active
- [ ] **Input Validation** working
- [ ] **Error Messages** don't expose internals

---

## 🚨 **CRITICAL SUCCESS INDICATORS**

### ✅ Database
- [ ] Tables created successfully
- [ ] Migrations applied
- [ ] Health check returns "healthy"

### ✅ Stripe
- [ ] Products created
- [ ] Prices configured
- [ ] Webhooks receiving events
- [ ] Checkout flow working

### ✅ Domain
- [ ] DNS propagated
- [ ] SSL certificate active
- [ ] Site loads on custom domain

### ✅ Application
- [ ] All API endpoints responding
- [ ] User registration/login working
- [ ] Receipt processing working
- [ ] Report generation working
- [ ] Subscription system working

---

## 📞 **SUPPORT RESOURCES**

### Documentation
- **Setup Guide**: `PRODUCTION_SETUP_GUIDE.md`
- **Security Guide**: `SECURITY.md`
- **Deployment Checklist**: `DEPLOYMENT_CHECKLIST.md`

### Scripts
- **Deploy**: `./deploy-production.sh`
- **Generate Secrets**: `node generate-secrets.js`

### Health Checks
- **Application**: `https://reimbursemeai.com/api/health`
- **Stripe Webhook**: Check Stripe Dashboard → Webhooks → Recent deliveries

---

## 🎉 **SUCCESS!**

Once all items are checked off:
1. **ReimburseMe is production-ready**
2. **Users can register and use the app**
3. **Subscriptions are working**
4. **All security measures are active**
5. **Monitoring is in place**

**Next Steps**: Set up monitoring alerts, configure backups, and consider adding comprehensive testing.

---

**Generated**: 2025-01-28  
**Status**: Ready for production deployment

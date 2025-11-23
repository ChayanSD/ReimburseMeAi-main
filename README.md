# ReimburseMe AI

A secure, production-ready expense reimbursement platform with AI-powered OCR, automated report generation, and comprehensive admin analytics.

## Features

- 🤖 **AI-Powered OCR**: Extract data from receipts using GPT-4 Vision
- 📊 **Smart Analytics**: Admin dashboard with anomaly detection
- 📄 **Professional Reports**: PDF/CSV exports with attestation
- 🔒 **Enterprise Security**: Rate limiting, input validation, user scoping
- 💳 **Stripe Integration**: Subscription management with webhooks
- 🎯 **Duplicate Detection**: Prevent duplicate expense submissions
- 📱 **Responsive Design**: Works on desktop and mobile

## Tech Stack

- **Frontend**: React + Vite + Tailwind CSS + shadcn/ui
- **Backend**: Node.js + Vite API routes
- **Database**: PostgreSQL (Neon)
- **Auth**: @auth/core (JWT)
- **Payments**: Stripe
- **Deployment**: Vercel
- **Testing**: Vitest

## Quick Start

### Prerequisites

- Node.js 18+
- pnpm 8+
- PostgreSQL database (Neon recommended)
- Stripe account

### Local Development

1. **Clone and install dependencies**
   ```bash
   git clone <repository-url>
   cd ReimburseMe
   pnpm install
   ```

2. **Set up environment variables**
   ```bash
   cp apps/web/.env.example apps/web/.env.local
   ```
   
   Fill in your environment variables:
   ```env
   DATABASE_URL=postgresql://username:password@hostname:port/database
   AUTH_SECRET=your-auth-secret-key
   AUTH_URL=http://localhost:3000
   APP_URL=http://localhost:3000
   STRIPE_SECRET_KEY=sk_test_...
   STRIPE_WEBHOOK_SECRET=whsec_...
   ADMIN_EMAILS=admin@yourdomain.com
   ```

3. **Set up the database**
   ```bash
   # Run the bootstrap SQL
   psql $DATABASE_URL -f apps/web/db/bootstrap.sql
   ```

4. **Start development server**
   ```bash
   pnpm dev
   ```

5. **Run tests**
   ```bash
   pnpm test
   ```

## 🚀 Production Deployment

### Quick Start (Production Ready!)

ReimburseMe is **production-ready** with comprehensive security, subscription management, and monitoring.

#### 1. **Run Database Migrations**
```bash
# Set your database URL
export DATABASE_URL="postgresql://username:password@hostname:port/database"

# Run migrations
./deploy-production.sh
```

#### 2. **Deploy to Vercel**
1. Connect GitHub repository to Vercel
2. Set build settings:
   - Framework: `vite`
   - Root Directory: `apps/web`
   - Build Command: `pnpm -C apps/web build`
   - Output Directory: `apps/web/build`
3. Add environment variables (see generated values below)

#### 3. **Configure Stripe**
1. Create products in Stripe Dashboard:
   - ReimburseMe Pro ($9.99/month, $99.99/year)
   - ReimburseMe Premium ($14.99/month, $149.99/year)
2. Set up webhook: `https://reimbursemeai.com/api/stripe/webhook`
3. Copy webhook secret to Vercel

#### 4. **Set Up Domain**
1. Configure DNS:
   - A record: `@` → `76.76.21.21`
   - CNAME: `www` → `cname.vercel-dns.com`
2. Add domain to Vercel project

### 🔐 **Generated Production Secrets**

**AUTH_SECRET**: `be85bb2d185a4888d1d8a29d91d59b60fd1e9af627d71f8655366566d9afe243`

**ADMIN_EMAILS**: `admin@reimbursemeai.com`

### 📋 **Environment Variables for Vercel**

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

### 🧪 **Verify Production Setup**

```bash
# Test all production features
node verify-production.js

# Check health endpoint
curl https://reimbursemeai.com/api/health
```

### 📚 **Production Documentation**

- **Complete Setup Guide**: `PRODUCTION_SETUP_GUIDE.md`
- **Production Checklist**: `PRODUCTION_CHECKLIST.md`
- **Security Guide**: `SECURITY.md`
- **Deployment Checklist**: `DEPLOYMENT_CHECKLIST.md`

### Custom Domain Setup

1. **DNS Configuration**
   Add these DNS records to your domain registrar:
   ```
   A     @     76.76.21.21
   CNAME www   cname.vercel-dns.com
   ```

2. **Vercel Domain Configuration**
   - Go to Vercel Dashboard → Project → Domains
   - Add `reimbursemeai.com` and `www.reimbursemeai.com`
   - Enable redirect from www to apex (or vice versa)

3. **SSL Certificate**
   - Vercel automatically provisions SSL certificates
   - Wait 5-10 minutes for certificate to be active

### Stripe Webhook Configuration

1. **Create Webhook Endpoint**
   - Go to Stripe Dashboard → Webhooks
   - Add endpoint: `https://reimbursemeai.com/api/stripe/webhook`
   - Select events:
     - `checkout.session.completed`
     - `customer.subscription.created`
     - `customer.subscription.updated`
     - `customer.subscription.deleted`
     - `invoice.payment_failed`

2. **Copy Webhook Secret**
   - Copy the webhook signing secret
   - Add to Vercel environment variables as `STRIPE_WEBHOOK_SECRET`

## API Documentation

### Authentication
All API routes require JWT authentication via `@auth/core`.

### Rate Limits
- Receipts: 60/min create, 300/min read
- Reports: 20/min create
- OCR: 30/min process
- Auth: 5 attempts per 15 minutes

### Key Endpoints

#### Receipts
- `GET /api/receipts` - List receipts with pagination
- `POST /api/receipts` - Create receipt
- `GET /api/receipts/[id]` - Get receipt
- `PUT /api/receipts/[id]` - Update receipt
- `DELETE /api/receipts/[id]` - Delete receipt

#### Reports
- `GET /api/reports` - List reports
- `POST /api/reports` - Generate report (PDF/CSV)

#### OCR
- `POST /api/ocr` - Process receipt with AI

#### Admin
- `GET /api/admin/dashboard` - Admin metrics (admin only)

#### Account
- `POST /api/account/delete` - Delete account and data

## Security Features

- **User Scoping**: Every database query includes `WHERE user_id = $currentUserId`
- **Input Validation**: Zod schemas for all inputs
- **Rate Limiting**: User-scoped rate limits with Redis fallback
- **Error Handling**: Consistent error responses, no data leakage
- **Webhook Security**: Stripe signature verification
- **SQL Injection Protection**: Parameterized queries only

## Database Schema

Key tables:
- `auth_users` - User accounts and subscription status
- `receipts` - Expense receipts with OCR data
- `reports` - Generated expense reports
- `company_settings` - User company information
- `audit_log` - System activity tracking

## Testing

```bash
# Run all tests
pnpm test

# Run tests with UI
pnpm test:ui

# Run specific test file
pnpm test receipts.spec.ts
```

## Monitoring & Analytics

### Admin Dashboard
Access at `/admin` (admin emails only):
- Receipts per day
- Reports per day
- OCR success rate
- Subscription metrics
- Anomaly detection

### Anomaly Detection
- Large amounts (>$1000)
- Potential duplicates
- Future dates
- High OCR failure rates

## Troubleshooting

### Common Issues

1. **Database Connection**
   - Verify `DATABASE_URL` is correct
   - Check database is accessible from Vercel
   - Run bootstrap SQL if tables missing

2. **Stripe Webhooks**
   - Verify webhook URL is correct
   - Check webhook secret matches
   - Test with Stripe CLI: `stripe listen --forward-to localhost:3000/api/stripe/webhook`

3. **Rate Limiting**
   - Check Redis connection (if using Upstash)
   - Falls back to in-memory if Redis unavailable

4. **OCR Failures**
   - Verify file URLs are accessible
   - Check API key configuration
   - Review confidence scores in admin dashboard

### Logs
- Vercel Function logs: Vercel Dashboard → Functions
- Database logs: Neon Dashboard → Logs
- Stripe logs: Stripe Dashboard → Logs

## Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email admin@reimbursemeai.com or create an issue in the repository.

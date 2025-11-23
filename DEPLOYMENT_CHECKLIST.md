# ReimburseMe Deployment Checklist

## Pre-Deployment

- [ ] All tests passing (`pnpm test`)
- [ ] Environment variables configured
- [ ] Database schema deployed (`bootstrap.sql`)
- [ ] Stripe account set up with test/live keys
- [ ] Domain registered and DNS configured

## Vercel Deployment

### 1. Project Setup
- [ ] Connect GitHub repository to Vercel
- [ ] Set build command: `pnpm -C apps/web build`
- [ ] Set output directory: `apps/web/build`
- [ ] Set framework: `vite`

### 2. Environment Variables
- [ ] `DATABASE_URL` - Production PostgreSQL connection
- [ ] `AUTH_SECRET` - Strong random secret (32+ chars)
- [ ] `AUTH_URL` - https://reimbursemeai.com
- [ ] `APP_URL` - https://reimbursemeai.com
- [ ] `STRIPE_SECRET_KEY` - Live/test Stripe key
- [ ] `STRIPE_WEBHOOK_SECRET` - From Stripe dashboard
- [ ] `ADMIN_EMAILS` - Comma-separated admin emails
- [ ] `NODE_ENV` - production

### 3. Domain Configuration
- [ ] Add `reimbursemeai.com` to Vercel domains
- [ ] Add `www.reimbursemeai.com` to Vercel domains
- [ ] Configure redirect (www → apex or vice versa)
- [ ] Wait for SSL certificate provisioning

## DNS Configuration

### Apex Domain (reimbursemeai.com)
```
Type: A
Name: @
Value: 76.76.21.21
TTL: 300
```

### WWW Subdomain
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
TTL: 300
```

## Stripe Configuration

### 1. Webhook Setup
- [ ] Go to Stripe Dashboard → Webhooks
- [ ] Add endpoint: `https://reimbursemeai.com/api/stripe/webhook`
- [ ] Select events:
  - [ ] `checkout.session.completed`
  - [ ] `customer.subscription.created`
  - [ ] `customer.subscription.updated`
  - [ ] `customer.subscription.deleted`
  - [ ] `invoice.payment_failed`
- [ ] Copy webhook signing secret
- [ ] Add to Vercel as `STRIPE_WEBHOOK_SECRET`

### 2. Test Webhook (Optional)
```bash
# Install Stripe CLI
stripe listen --forward-to https://reimbursemeai.com/api/stripe/webhook
```

## Database Setup

### 1. Run Bootstrap SQL
```bash
psql $DATABASE_URL -f apps/web/db/bootstrap.sql
```

### 2. Verify Tables
```sql
-- Check all tables exist
\dt

-- Verify indexes
\di

-- Check sample data
SELECT COUNT(*) FROM auth_users;
```

## Post-Deployment Testing

### 1. Basic Functionality
- [ ] Homepage loads correctly
- [ ] User registration works
- [ ] User login works
- [ ] Receipt upload works
- [ ] OCR processing works
- [ ] Report generation works

### 2. Admin Features
- [ ] Admin dashboard accessible (admin emails only)
- [ ] Metrics display correctly
- [ ] Anomaly detection working

### 3. Security Testing
- [ ] Rate limiting active
- [ ] Input validation working
- [ ] User data properly scoped
- [ ] Error messages don't leak data

### 4. Stripe Integration
- [ ] Test payment flow works
- [ ] Webhook receives events
- [ ] Subscription status updates
- [ ] Customer portal accessible

### 5. Performance Testing
- [ ] Page load times < 3 seconds
- [ ] API response times < 1 second
- [ ] PDF generation < 10 seconds
- [ ] OCR processing < 30 seconds

## Monitoring Setup

### 1. Vercel Analytics
- [ ] Enable Vercel Analytics
- [ ] Monitor function performance
- [ ] Set up alerts for errors

### 2. Database Monitoring
- [ ] Monitor connection pool
- [ ] Track query performance
- [ ] Set up slow query alerts

### 3. Stripe Monitoring
- [ ] Monitor webhook delivery
- [ ] Track payment success rates
- [ ] Set up failed payment alerts

## Security Checklist

- [ ] All API routes require authentication
- [ ] User data properly scoped in all queries
- [ ] Input validation on all endpoints
- [ ] Rate limiting configured
- [ ] Error handling doesn't expose internals
- [ ] Webhook signature verification
- [ ] HTTPS enforced
- [ ] Admin access restricted

## Backup & Recovery

### 1. Database Backups
- [ ] Automated daily backups configured
- [ ] Point-in-time recovery available
- [ ] Backup retention policy set

### 2. Code Backups
- [ ] Git repository backed up
- [ ] Deployment history maintained
- [ ] Rollback procedures documented

## Go-Live Checklist

- [ ] All tests passing
- [ ] Performance benchmarks met
- [ ] Security audit completed
- [ ] Monitoring configured
- [ ] Backup procedures in place
- [ ] Team trained on admin features
- [ ] Documentation updated
- [ ] Support procedures defined

## Post-Launch

### Week 1
- [ ] Monitor error rates
- [ ] Check user feedback
- [ ] Verify all features working
- [ ] Monitor performance metrics

### Week 2-4
- [ ] Analyze usage patterns
- [ ] Optimize based on metrics
- [ ] Address any issues
- [ ] Plan feature improvements

## Emergency Procedures

### If Site Goes Down
1. Check Vercel dashboard for function errors
2. Check database connectivity
3. Check Stripe webhook status
4. Rollback to previous deployment if needed

### If Database Issues
1. Check Neon dashboard
2. Verify connection string
3. Check for query timeouts
4. Restore from backup if needed

### If Stripe Issues
1. Check Stripe dashboard
2. Verify webhook configuration
3. Test payment flow manually
4. Contact Stripe support if needed

## Contact Information

- **Technical Issues**: Create GitHub issue
- **Stripe Support**: Stripe Dashboard → Support
- **Vercel Support**: Vercel Dashboard → Support
- **Database Issues**: Neon Dashboard → Support

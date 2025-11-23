#!/usr/bin/env node

// Generate production secrets for ReimburseMe
const crypto = require('crypto');

console.log('🔐 ReimburseMe Production Secrets Generator');
console.log('==========================================');
console.log('');

// Generate AUTH_SECRET (32 characters)
const authSecret = crypto.randomBytes(32).toString('hex');
console.log('AUTH_SECRET:');
console.log(authSecret);
console.log('');

// Generate CSRF secret (32 characters)
const csrfSecret = crypto.randomBytes(32).toString('hex');
console.log('CSRF_SECRET (optional):');
console.log(csrfSecret);
console.log('');

// Generate random admin email
const adminEmail = `admin@reimbursemeai.com`;
console.log('ADMIN_EMAILS:');
console.log(adminEmail);
console.log('');

console.log('📋 Environment Variables for Vercel:');
console.log('=====================================');
console.log('');
console.log('DATABASE_URL=postgresql://username:password@hostname:port/database');
console.log(`AUTH_SECRET=${authSecret}`);
console.log('AUTH_URL=https://reimbursemeai.com');
console.log('APP_URL=https://reimbursemeai.com');
console.log('OPENAI_API_KEY=sk-proj-your-openai-key');
console.log('STRIPE_MODE=live');
console.log('STRIPE_SECRET_KEY_LIVE=sk_live_your-live-key');
console.log('STRIPE_SECRET_KEY_TEST=sk_test_your-test-key');
console.log('STRIPE_WEBHOOK_SECRET_LIVE=whsec_your-live-webhook-secret');
console.log('STRIPE_WEBHOOK_SECRET_TEST=whsec_your-test-webhook-secret');
console.log(`ADMIN_EMAILS=${adminEmail}`);
console.log('NODE_ENV=production');
console.log('');
console.log('PRICE_PRO_MONTHLY=price_pro_monthly_999');
console.log('PRICE_PRO_YEARLY=price_pro_yearly_9999');
console.log('PRICE_PREMIUM_MONTHLY=price_premium_monthly_1499');
console.log('PRICE_PREMIUM_YEARLY=price_premium_yearly_14999');
console.log('');

console.log('🚀 Next Steps:');
console.log('1. Set DATABASE_URL to your production database');
console.log('2. Get OpenAI API key from https://platform.openai.com/api-keys');
console.log('3. Get Stripe keys from https://dashboard.stripe.com/apikeys');
console.log('4. Create Stripe products and get webhook secrets');
console.log('5. Add all variables to Vercel dashboard');
console.log('6. Run ./deploy-production.sh');
console.log('');

console.log('📖 See PRODUCTION_SETUP_GUIDE.md for detailed instructions');

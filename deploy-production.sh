#!/bin/bash

# ReimburseMe Production Deployment Script
# Run this script to deploy to production

set -e

echo "🚀 ReimburseMe Production Deployment"
echo "===================================="

# Check if DATABASE_URL is set
if [ -z "$DATABASE_URL" ]; then
    echo "❌ DATABASE_URL environment variable not set"
    echo "Please set your production database URL:"
    echo "export DATABASE_URL='postgresql://username:password@hostname:port/database'"
    exit 1
fi

echo "✅ DATABASE_URL is set"

# Run database migrations
echo "📊 Running database migrations..."

echo "1. Running bootstrap SQL..."
psql $DATABASE_URL -f apps/web/db/bootstrap.sql

echo "2. Running subscription migration..."
psql $DATABASE_URL -f apps/web/db/2025_01_28_subscription.sql

echo "✅ Database migrations completed"

# Verify tables exist
echo "🔍 Verifying database schema..."
psql $DATABASE_URL -c "\dt" | grep -E "(auth_users|receipts|reports|subscription_)" || {
    echo "❌ Database schema verification failed"
    exit 1
}

echo "✅ Database schema verified"

# Build the application
echo "🏗️ Building application..."
cd apps/web
SKIP_ENV_VALIDATION=true pnpm build
cd ../..

echo "✅ Application built successfully"

echo ""
echo "🎉 Database setup complete!"
echo ""
echo "Next steps:"
echo "1. Set environment variables in Vercel dashboard"
echo "2. Create Stripe products and prices"
echo "3. Configure Stripe webhooks"
echo "4. Configure DNS and add domains to Vercel"
echo "5. Deploy to Vercel"
echo ""
echo "See PRODUCTION_READINESS_REPORT.md for detailed instructions"

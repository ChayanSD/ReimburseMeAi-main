#!/bin/bash

# ReimburseMe - Import .env to Vercel
# This script helps you import your .env file to Vercel

set -e

echo "📥 ReimburseMe - Import Environment Variables to Vercel"
echo "========================================================="
echo ""

# Check if .env exists
if [ ! -f .env ]; then
    echo "❌ .env file not found!"
    echo ""
    echo "📝 Steps to create .env:"
    echo "   1. Copy the template: cp .env.example .env"
    echo "   2. Edit .env and fill in your actual values"
    echo "   3. Run this script again"
    echo ""
    exit 1
fi

# Check if vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "❌ Vercel CLI not found!"
    echo ""
    echo "📦 Install Vercel CLI:"
    echo "   npm i -g vercel"
    echo "   or"
    echo "   pnpm add -g vercel"
    echo ""
    exit 1
fi

# Check if logged in
if ! vercel whoami &> /dev/null; then
    echo "⚠️  Not logged in to Vercel"
    echo "   Running: vercel login"
    vercel login
fi

# Check if project is linked
if [ ! -f .vercel/project.json ]; then
    echo "⚠️  Project not linked to Vercel"
    echo "   Running: vercel link"
    vercel link
fi

echo ""
echo "📤 Pushing environment variables to Vercel..."
echo ""

# Ask for environment
echo "Select environment(s) to push to:"
echo "  1) Production only"
echo "  2) Preview only"
echo "  3) Development only"
echo "  4) All environments (Production, Preview, Development)"
echo ""
read -p "Enter choice [1-4] (default: 4): " env_choice
env_choice=${env_choice:-4}

case $env_choice in
    1)
        echo "📤 Pushing to Production..."
        vercel env push .env --environment production --yes
        ;;
    2)
        echo "📤 Pushing to Preview..."
        vercel env push .env --environment preview --yes
        ;;
    3)
        echo "📤 Pushing to Development..."
        vercel env push .env --environment development --yes
        ;;
    4)
        echo "📤 Pushing to all environments..."
        vercel env push .env --yes
        ;;
    *)
        echo "❌ Invalid choice"
        exit 1
        ;;
esac

echo ""
echo "✅ Environment variables imported successfully!"
echo ""
echo "🔍 Verify with: vercel env ls"
echo "📋 List all variables: vercel env ls"
echo ""
echo "⚠️  Remember: Variables only apply to NEW deployments"
echo "   Redeploy your project after importing variables"
echo ""


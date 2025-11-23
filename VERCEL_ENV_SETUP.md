# 🔐 Vercel Environment Variables Setup Guide

**Step-by-Step Walkthrough**

---

## **Step 1: Access Your Vercel Project**

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Sign in to your account
3. Find and click on your **ReimburseMe** project
   - If you haven't created a project yet, see [VERCEL_SETUP_WALKTHROUGH.md](./VERCEL_SETUP_WALKTHROUGH.md)

---

## **Step 2: Navigate to Environment Variables**

1. In your project dashboard, click on **"Settings"** (top navigation)
2. In the left sidebar, click **"Environment Variables"**
3. You'll see a page with:
   - A search bar at the top
   - A table showing existing variables (if any)
   - An **"Add New"** button

---

## **Step 3: Add Each Environment Variable**

For each variable below, follow these steps:

1. Click the **"Add New"** button (or the **"Add"** button)
2. Enter the **Key** (variable name) in the first field
3. Enter the **Value** in the second field
4. Select which environments to apply to:
   - ☑️ **Production** (required for live site)
   - ☑️ **Preview** (optional, for branch previews)
   - ☑️ **Development** (optional, for local dev)
5. Click **"Save"**
6. Repeat for each variable

---

## **Step 4: Required Environment Variables**

Add these variables **one by one**:

### **1. DATABASE_URL** (Critical)

**Key:** `DATABASE_URL`  
**Value:** Your Neon database connection string  
**Example:**
```
postgresql://neondb_owner:npg_RCBidyEWk76u@ep-summer-resonance-ahwvsipa-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require
```

**Where to get it:**
- Go to [Neon Console](https://console.neon.tech)
- Select your project
- Copy the connection string

**Environments:** ☑️ Production, ☑️ Preview, ☑️ Development

---

### **2. AUTH_SECRET** (Critical)

**Key:** `AUTH_SECRET`  
**Value:** A random 32+ character string

**Generate it:**
```bash
# Run this command in your terminal:
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

**Example output:**
```
a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6
```

**Copy the entire output** and paste it as the value.

**Environments:** ☑️ Production, ☑️ Preview, ☑️ Development

---

### **3. AUTH_URL** (Critical)

**Key:** `AUTH_URL`  
**Value:** Your production domain URL

**For first deployment (use Vercel preview URL):**
```
https://your-project-name.vercel.app
```

**After setting up custom domain:**
```
https://yourdomain.com
```

**Environments:** ☑️ Production, ☑️ Preview, ☑️ Development

---

### **4. APP_URL** (Critical)

**Key:** `APP_URL`  
**Value:** Same as AUTH_URL

**For first deployment:**
```
https://your-project-name.vercel.app
```

**After custom domain:**
```
https://yourdomain.com
```

**Environments:** ☑️ Production, ☑️ Preview, ☑️ Development

---

### **5. OPENAI_API_KEY** (Critical)

**Key:** `OPENAI_API_KEY`  
**Value:** Your OpenAI API key

**Where to get it:**
1. Go to [OpenAI Platform](https://platform.openai.com/api-keys)
2. Sign in to your account
3. Click **"Create new secret key"**
4. Copy the key (starts with `sk-proj-...` or `sk-...`)
5. **Important:** Save it immediately - you won't see it again!

**Example:**
```
sk-proj-abc123def456ghi789jkl012mno345pqr678stu901vwx234yz
```

**Environments:** ☑️ Production, ☑️ Preview, ☑️ Development

---

### **6. STRIPE_MODE** (Critical)

**Key:** `STRIPE_MODE`  
**Value:** `test` or `live`

**For testing:**
```
test
```

**For production:**
```
live
```

**Environments:** ☑️ Production, ☑️ Preview, ☑️ Development

---

### **7. STRIPE_SECRET_KEY_TEST** (Required for testing)

**Key:** `STRIPE_SECRET_KEY_TEST`  
**Value:** Your Stripe test secret key

**Where to get it:**
1. Go to [Stripe Dashboard](https://dashboard.stripe.com)
2. Make sure you're in **Test mode** (toggle in top right)
3. Go to **Developers** → **API keys**
4. Copy the **Secret key** (starts with `sk_test_...`)

**Example:**
```
<!-- sk_test_51AbC123dEf456GhI789JkL012MnO345PqR678StU901VwX234Yz -->
```

**Environments:** ☑️ Production, ☑️ Preview, ☑️ Development

---

### **8. STRIPE_SECRET_KEY_LIVE** (Required for production)

**Key:** `STRIPE_SECRET_KEY_LIVE`  
**Value:** Your Stripe live secret key

**Where to get it:**
1. Go to [Stripe Dashboard](https://dashboard.stripe.com)
2. Switch to **Live mode** (toggle in top right)
3. Go to **Developers** → **API keys**
4. Copy the **Secret key** (starts with `sk_live_...`)

**Example:**
```
<!-- sk_live_51AbC123dEf456GhI789JkL012MnO345PqR678StU901VwX234Yz -->
```

**Environments:** ☑️ Production only

---

### **9. STRIPE_WEBHOOK_SECRET_TEST** (Set after webhook setup)

**Key:** `STRIPE_WEBHOOK_SECRET_TEST`  
**Value:** Your Stripe test webhook signing secret

**Where to get it:**
1. Go to [Stripe Dashboard](https://dashboard.stripe.com)
2. Make sure you're in **Test mode**
3. Go to **Developers** → **Webhooks**
4. Click on your webhook endpoint (or create one)
5. Click **"Reveal"** next to "Signing secret"
6. Copy the secret (starts with `whsec_...`)

**Note:** You'll need to create the webhook endpoint first. See [VERCEL_SETUP_WALKTHROUGH.md](./VERCEL_SETUP_WALKTHROUGH.md) for webhook setup.

**Environments:** ☑️ Production, ☑️ Preview, ☑️ Development

---

### **10. STRIPE_WEBHOOK_SECRET_LIVE** (Set after webhook setup)

**Key:** `STRIPE_WEBHOOK_SECRET_LIVE`  
**Value:** Your Stripe live webhook signing secret

**Where to get it:**
1. Go to [Stripe Dashboard](https://dashboard.stripe.com)
2. Switch to **Live mode**
3. Go to **Developers** → **Webhooks**
4. Click on your webhook endpoint
5. Click **"Reveal"** next to "Signing secret"
6. Copy the secret (starts with `whsec_...`)

**Environments:** ☑️ Production only

---

### **11. ADMIN_EMAILS** (Critical)

**Key:** `ADMIN_EMAILS`  
**Value:** Comma-separated list of admin email addresses

**Single admin:**
```
admin@yourdomain.com
```

**Multiple admins:**
```
admin@yourdomain.com,admin2@yourdomain.com,owner@yourdomain.com
```

**Important:** These emails will have access to the admin dashboard at `/admin`

**Environments:** ☑️ Production, ☑️ Preview, ☑️ Development

---

### **12. NODE_ENV** (Critical)

**Key:** `NODE_ENV`  
**Value:** `production`

**Always set to:**
```
production
```

**Environments:** ☑️ Production, ☑️ Preview

---

## **Step 5: Optional Environment Variables**

These are optional but recommended:

### **UPSTASH_REDIS_REST_URL** (Optional - for rate limiting)

**Key:** `UPSTASH_REDIS_REST_URL`  
**Value:** Your Upstash Redis REST URL

**Where to get it:**
1. Sign up at [Upstash](https://upstash.com)
2. Create a Redis database
3. Copy the REST URL

**Environments:** ☑️ Production, ☑️ Preview

---

### **UPSTASH_REDIS_REST_TOKEN** (Optional - for rate limiting)

**Key:** `UPSTASH_REDIS_REST_TOKEN`  
**Value:** Your Upstash Redis REST token

**Where to get it:**
1. In your Upstash dashboard
2. Copy the REST token from your Redis database

**Environments:** ☑️ Production, ☑️ Preview

---

## **Step 6: Verify Your Variables**

After adding all variables:

1. Scroll through the list to verify all variables are present
2. Check that:
   - ✅ All required variables are added
   - ✅ Values don't have extra spaces
   - ✅ Correct environments are selected
   - ✅ Secrets are not exposed (they'll show as `••••••••`)

---

## **Step 7: Redeploy Your Project**

**Important:** After adding/changing environment variables, you must redeploy:

1. Go to your project's **"Deployments"** tab
2. Click the **"⋯"** (three dots) menu on the latest deployment
3. Click **"Redeploy"**
4. Or push a new commit to trigger a new deployment

**Why?** Environment variables are only available to new deployments.

---

## **Step 8: Verify Variables Are Working**

After redeployment, test your application:

1. Visit your site: `https://your-project.vercel.app`
2. Check the health endpoint:
   ```bash
   curl https://your-project.vercel.app/api/health
   ```
3. Should return:
   ```json
   {
     "status": "healthy",
     "services": {
       "database": { "status": "healthy" },
       "openai": { "status": "healthy" }
     }
   }
   ```

---

## **Quick Reference: All Variables**

Copy-paste checklist:

```
☐ DATABASE_URL
☐ AUTH_SECRET
☐ AUTH_URL
☐ APP_URL
☐ OPENAI_API_KEY
☐ STRIPE_MODE
☐ STRIPE_SECRET_KEY_TEST
☐ STRIPE_SECRET_KEY_LIVE
☐ STRIPE_WEBHOOK_SECRET_TEST
☐ STRIPE_WEBHOOK_SECRET_LIVE
☐ ADMIN_EMAILS
☐ NODE_ENV
☐ UPSTASH_REDIS_REST_URL (optional)
☐ UPSTASH_REDIS_REST_TOKEN (optional)
```

---

## **Common Issues & Solutions**

### **Issue: Variable not found after deployment**

**Solution:**
- Make sure you selected the correct environment (Production/Preview/Development)
- Redeploy your project after adding variables
- Check for typos in variable names (case-sensitive!)

### **Issue: Build fails with "missing environment variable"**

**Solution:**
- Verify all required variables are added
- Check variable names match exactly (no extra spaces)
- Make sure you selected the correct environment

### **Issue: Database connection fails**

**Solution:**
- Verify `DATABASE_URL` is correct
- Check for special characters in password (may need URL encoding)
- Ensure database allows connections from Vercel IPs

### **Issue: Stripe webhooks not working**

**Solution:**
- Verify webhook secret matches in Stripe Dashboard
- Check webhook URL is correct in Stripe
- Make sure you added the secret for the correct mode (test/live)

---

## **Security Best Practices**

1. ✅ **Never commit** `.env` files to Git
2. ✅ **Use different secrets** for Production, Preview, and Development
3. ✅ **Rotate secrets** periodically (especially AUTH_SECRET)
4. ✅ **Limit admin emails** to trusted addresses only
5. ✅ **Use Stripe test mode** during development
6. ✅ **Review access logs** regularly

---

## **Next Steps**

After setting up environment variables:

1. ✅ **Redeploy** your project
2. ✅ **Test** the health endpoint
3. ✅ **Configure Stripe webhooks** (see [VERCEL_SETUP_WALKTHROUGH.md](./VERCEL_SETUP_WALKTHROUGH.md))
4. ✅ **Set up custom domain** (optional)
5. ✅ **Test all features** (signup, login, upload, etc.)

---

## **Need Help?**

- **Vercel Docs:** [vercel.com/docs/environment-variables](https://vercel.com/docs/environment-variables)
- **Check Logs:** Vercel Dashboard → Your Project → Functions → Logs
- **Health Check:** `https://your-project.vercel.app/api/health`

---

**🎉 You're all set!** Your environment variables are now configured in Vercel.



# 🔐 Vercel Environment Variables - Quick Reference

**Copy-paste ready checklist for Vercel Dashboard**

---

## ✅ **Required Environment Variables**

Add these in **Vercel Dashboard → Settings → Environment Variables**:

### **Critical Variables (Must Have)**

| Variable Name | Example Value | Where to Get It |
|--------------|---------------|-----------------|
| `DATABASE_URL` | `postgresql://user:pass@host:port/db` | Neon Console → Connection String |
| `AUTH_SECRET` | `a1b2c3d4e5f6...` (64 chars) | Generate: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |
| `AUTH_URL` | `https://your-project.vercel.app` | Your Vercel deployment URL |
| `APP_URL` | `https://your-project.vercel.app` | Same as AUTH_URL |
| `OPENAI_API_KEY` | `sk-proj-...` | [OpenAI Platform](https://platform.openai.com/api-keys) |
| `STRIPE_MODE` | `test` or `live` | `test` for testing, `live` for production |
| `STRIPE_SECRET_KEY_TEST` | `sk_test_...` | Stripe Dashboard → Test Mode → API Keys |
| `STRIPE_SECRET_KEY_LIVE` | `sk_live_...` | Stripe Dashboard → Live Mode → API Keys |
| `STRIPE_WEBHOOK_SECRET_TEST` | `whsec_...` | Stripe Dashboard → Test Mode → Webhooks → Signing Secret |
| `STRIPE_WEBHOOK_SECRET_LIVE` | `whsec_...` | Stripe Dashboard → Live Mode → Webhooks → Signing Secret |
| `ADMIN_EMAILS` | `admin@example.com` | Comma-separated admin emails |
| `NODE_ENV` | `production` | Always set to `production` |

### **Optional Variables (Recommended)**

| Variable Name | Example Value | Where to Get It |
|--------------|---------------|-----------------|
| `UPSTASH_REDIS_REST_URL` | `https://...` | [Upstash Dashboard](https://upstash.com) → Redis → REST URL |
| `UPSTASH_REDIS_REST_TOKEN` | `token...` | Upstash Dashboard → Redis → REST Token |

---

## 📋 **Quick Copy-Paste Checklist**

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

## 🚀 **Step-by-Step Setup**

### **1. Generate AUTH_SECRET**

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copy the output (64 characters) and use it as your `AUTH_SECRET` value.

### **2. Get Database URL**

1. Go to [Neon Console](https://console.neon.tech)
2. Select your project
3. Copy the connection string (starts with `postgresql://`)

### **3. Get OpenAI API Key**

1. Go to [OpenAI Platform](https://platform.openai.com/api-keys)
2. Click "Create new secret key"
3. Copy the key (starts with `sk-proj-` or `sk-`)

### **4. Get Stripe Keys**

**Test Mode:**
1. Go to [Stripe Dashboard](https://dashboard.stripe.com)
2. Toggle to **Test mode** (top right)
3. Go to **Developers** → **API keys**
4. Copy **Secret key** (`sk_test_...`)

**Live Mode:**
1. Toggle to **Live mode**
2. Go to **Developers** → **API keys**
3. Copy **Secret key** (`sk_live_...`)

### **5. Get Stripe Webhook Secrets**

**After creating webhook endpoint:**
1. Go to **Developers** → **Webhooks**
2. Click on your webhook endpoint
3. Click **"Reveal"** next to "Signing secret"
4. Copy the secret (`whsec_...`)

**Webhook URL:** `https://your-project.vercel.app/api/billing/webhook`

---

## ⚙️ **Environment Selection**

For each variable, select:
- ✅ **Production** (required for live site)
- ✅ **Preview** (optional, for branch previews)
- ✅ **Development** (optional, for local dev)

**Note:** `STRIPE_SECRET_KEY_LIVE` and `STRIPE_WEBHOOK_SECRET_LIVE` should only be set for **Production**.

---

## 🔍 **Validation Rules**

The application validates these rules:

- `DATABASE_URL`: Must be a valid PostgreSQL URL
- `AUTH_SECRET`: Must be at least 32 characters (64 recommended)
- `AUTH_URL`: Must be a valid URL
- `APP_URL`: Must be a valid URL
- `OPENAI_API_KEY`: Must start with `sk-`
- `STRIPE_SECRET_KEY_*`: Must start with `sk_`
- `STRIPE_WEBHOOK_SECRET_*`: Must start with `whsec_`
- `STRIPE_MODE`: Must be either `test` or `live`
- `ADMIN_EMAILS`: Required, comma-separated emails

---

## ⚠️ **Important Notes**

1. **After adding variables, you MUST redeploy** for them to take effect
2. **Stripe Configuration:** You need either:
   - Old format: `STRIPE_SECRET_KEY` + `STRIPE_WEBHOOK_SECRET`, OR
   - New format: `STRIPE_SECRET_KEY_LIVE/TEST` + `STRIPE_WEBHOOK_SECRET_LIVE/TEST` (recommended)
3. **For Production:** Set `STRIPE_MODE=live` and use live keys
4. **For Testing:** Set `STRIPE_MODE=test` and use test keys
5. **Never commit** `.env` files to Git

---

## 🧪 **Test Your Configuration**

After deployment, test with:

```bash
curl https://your-project.vercel.app/api/health
```

Should return:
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

## 📚 **Full Documentation**

For detailed step-by-step instructions, see:
- [VERCEL_ENV_SETUP.md](./VERCEL_ENV_SETUP.md) - Complete walkthrough
- [VERCEL_SETUP_WALKTHROUGH.md](./VERCEL_SETUP_WALKTHROUGH.md) - Full deployment guide

---

## 🆘 **Troubleshooting**

### Variable not found after deployment?
- ✅ Check you selected the correct environment (Production/Preview)
- ✅ Redeploy after adding variables
- ✅ Verify variable names (case-sensitive!)

### Build fails with validation error?
- ✅ Check all required variables are added
- ✅ Verify format matches validation rules above
- ✅ Ensure no extra spaces in values

### Database connection fails?
- ✅ Verify `DATABASE_URL` format is correct
- ✅ Check database allows connections from Vercel IPs
- ✅ URL-encode special characters in password

---

**🎉 Ready to deploy!** Add these variables in Vercel and redeploy your project.


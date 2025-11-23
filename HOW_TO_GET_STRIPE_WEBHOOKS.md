# 🔗 How to Get Stripe Webhook Secrets

**Complete Step-by-Step Guide**

---

## 📋 **Overview**

Stripe webhooks allow your application to receive real-time notifications about events like:
- Successful payments
- Subscription changes
- Payment failures
- Checkout completions

You need to:
1. Create a webhook endpoint in Stripe
2. Get the webhook signing secret
3. Add it to your Vercel environment variables

---

## 🚀 **Step-by-Step Instructions**

### **Step 1: Deploy Your Application First**

⚠️ **Important:** Your webhook endpoint must be live before you can create it in Stripe.

1. Deploy your app to Vercel
2. Get your deployment URL (e.g., `https://your-project.vercel.app`)
3. Or use your custom domain (e.g., `https://yourdomain.com`)

---

### **Step 2: Access Stripe Dashboard**

1. Go to [Stripe Dashboard](https://dashboard.stripe.com)
2. Sign in to your account

---

### **Step 3: Create Webhook Endpoint (Test Mode)**

**For Testing (Recommended First):**

1. **Toggle to Test Mode** (toggle in top right corner)
   - You should see "Test mode" highlighted

2. **Navigate to Webhooks:**
   - Click **"Developers"** in the left sidebar
   - Click **"Webhooks"**

3. **Add Endpoint:**
   - Click **"Add endpoint"** button (top right)

4. **Configure Endpoint:**
   - **Endpoint URL:** 
     ```
     https://your-project.vercel.app/api/stripe/webhook
     ```
     Or if you have a custom domain:
     ```
     https://yourdomain.com/api/stripe/webhook
     ```
   
   - **Description (optional):** "ReimburseMe Webhook Endpoint"

5. **Select Events to Send:**
   Check these events:
   - ☑️ `checkout.session.completed`
   - ☑️ `customer.subscription.created`
   - ☑️ `customer.subscription.updated`
   - ☑️ `customer.subscription.deleted`
   - ☑️ `invoice.payment_succeeded`
   - ☑️ `invoice.payment_failed`
   - ☑️ `customer.subscription.trial_will_end`

6. **Click "Add endpoint"**

7. **Copy the Signing Secret:**
   - After creating the endpoint, you'll see a page with endpoint details
   - Find **"Signing secret"** section
   - Click **"Reveal"** or **"Click to reveal"**
   - Copy the secret (starts with `whsec_...`)
   - **⚠️ Save this immediately - you won't see it again!**

8. **Add to Vercel:**
   - Go to Vercel Dashboard → Your Project → Settings → Environment Variables
   - Add new variable:
     - **Key:** `STRIPE_WEBHOOK_SECRET_TEST`
     - **Value:** `whsec_...` (the secret you just copied)
     - **Environment:** ☑️ Production, ☑️ Preview, ☑️ Development
   - Click **"Save"**

---

### **Step 4: Create Webhook Endpoint (Live Mode)**

**For Production:**

1. **Toggle to Live Mode** (toggle in top right corner)
   - You should see "Live mode" highlighted

2. **Navigate to Webhooks:**
   - Click **"Developers"** → **"Webhooks"**

3. **Add Endpoint:**
   - Click **"Add endpoint"** button

4. **Configure Endpoint:**
   - **Endpoint URL:** 
     ```
     https://yourdomain.com/api/stripe/webhook
     ```
     (Use your production domain, not preview URL)
   
   - **Description:** "ReimburseMe Production Webhook"

5. **Select Events to Send:**
   Same events as test mode:
   - ☑️ `checkout.session.completed`
   - ☑️ `customer.subscription.created`
   - ☑️ `customer.subscription.updated`
   - ☑️ `customer.subscription.deleted`
   - ☑️ `invoice.payment_succeeded`
   - ☑️ `invoice.payment_failed`
   - ☑️ `customer.subscription.trial_will_end`

6. **Click "Add endpoint"**

7. **Copy the Signing Secret:**
   - Click **"Reveal"** next to "Signing secret"
   - Copy the secret (starts with `whsec_...`)
   - **⚠️ Save this immediately!**

8. **Add to Vercel:**
   - Go to Vercel Dashboard → Environment Variables
   - Add new variable:
     - **Key:** `STRIPE_WEBHOOK_SECRET_LIVE`
     - **Value:** `whsec_...` (the live secret)
     - **Environment:** ☑️ Production only
   - Click **"Save"**

---

## 📝 **Quick Reference**

### **Webhook Endpoint URL Format:**

```
https://your-domain.com/api/stripe/webhook
```

**Examples:**
- Vercel preview: `https://reimburse-me-abc123.vercel.app/api/stripe/webhook`
- Custom domain: `https://reimbursemeai.com/api/stripe/webhook`
- Local testing: `http://localhost:4000/api/stripe/webhook` (use Stripe CLI)

### **Required Events:**

```
☑️ checkout.session.completed
☑️ customer.subscription.created
☑️ customer.subscription.updated
☑️ customer.subscription.deleted
☑️ invoice.payment_succeeded
☑️ invoice.payment_failed
☑️ customer.subscription.trial_will_end
```

### **Environment Variables:**

```
STRIPE_WEBHOOK_SECRET_TEST=whsec_...  (for test mode)
STRIPE_WEBHOOK_SECRET_LIVE=whsec_...  (for live mode)
```

---

## 🧪 **Testing Webhooks**

### **Method 1: Using Stripe Dashboard**

1. Go to Stripe Dashboard → Webhooks
2. Click on your webhook endpoint
3. Click **"Send test webhook"**
4. Select an event type (e.g., `checkout.session.completed`)
5. Click **"Send test webhook"**
6. Check your Vercel function logs to see if it was received

### **Method 2: Using Stripe CLI (Local Testing)**

1. **Install Stripe CLI:**
   ```bash
   # macOS
   brew install stripe/stripe-cli/stripe
   
   # Or download from: https://stripe.com/docs/stripe-cli
   ```

2. **Login to Stripe:**
   ```bash
   stripe login
   ```

3. **Forward webhooks to your local server:**
   ```bash
   stripe listen --forward-to http://localhost:4000/api/stripe/webhook
   ```

4. **Trigger a test event:**
   ```bash
   stripe trigger checkout.session.completed
   ```

5. **For production testing:**
   ```bash
   stripe listen --forward-to https://yourdomain.com/api/stripe/webhook
   ```

---

## ✅ **Verification Checklist**

After setting up webhooks:

- [ ] Test mode webhook endpoint created
- [ ] Test mode webhook secret copied and added to Vercel
- [ ] Live mode webhook endpoint created
- [ ] Live mode webhook secret copied and added to Vercel
- [ ] All required events selected
- [ ] Webhook URL is correct (matches your deployment)
- [ ] Redeployed Vercel project after adding secrets
- [ ] Tested webhook with Stripe Dashboard or CLI

---

## 🐛 **Troubleshooting**

### **Issue: Webhook not receiving events**

**Solutions:**
1. ✅ Verify webhook URL is correct in Stripe Dashboard
2. ✅ Check webhook secret matches in Vercel env vars
3. ✅ Ensure you're using the correct secret for the mode (test/live)
4. ✅ Check Vercel function logs for errors
5. ✅ Verify your app is deployed and accessible

### **Issue: "Webhook signature verification failed"**

**Solutions:**
1. ✅ Check webhook secret is correct (no extra spaces)
2. ✅ Ensure you're using the right secret for test vs live mode
3. ✅ Verify `STRIPE_MODE` environment variable matches
4. ✅ Check secret starts with `whsec_`

### **Issue: Can't find signing secret**

**Solutions:**
1. ✅ Click on your webhook endpoint in Stripe Dashboard
2. ✅ Look for "Signing secret" section
3. ✅ Click "Reveal" button
4. ✅ If you lost it, you can create a new endpoint or regenerate the secret

### **Issue: Webhook endpoint returns 404**

**Solutions:**
1. ✅ Verify the URL path: `/api/stripe/webhook`
2. ✅ Check your Vercel deployment is live
3. ✅ Verify the route exists in your codebase
4. ✅ Check Vercel function logs

---

## 📚 **Additional Resources**

- **Stripe Webhook Docs:** [stripe.com/docs/webhooks](https://stripe.com/docs/webhooks)
- **Stripe CLI Docs:** [stripe.com/docs/stripe-cli](https://stripe.com/docs/stripe-cli)
- **Webhook Testing:** [stripe.com/docs/webhooks/test](https://stripe.com/docs/webhooks/test)

---

## 🎯 **Next Steps**

After setting up webhooks:

1. ✅ **Redeploy** your Vercel project (secrets only apply to new deployments)
2. ✅ **Test** webhook with Stripe Dashboard
3. ✅ **Monitor** webhook events in Stripe Dashboard → Webhooks → Your endpoint
4. ✅ **Check logs** in Vercel Dashboard → Functions → Logs

---

**🎉 Done!** Your Stripe webhooks are now configured and ready to receive events.


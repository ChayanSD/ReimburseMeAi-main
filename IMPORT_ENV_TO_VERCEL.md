# 📥 Import Environment Variables to Vercel

This guide shows you how to import your `.env` file directly into Vercel.

---

## 🚀 **Method 1: Using Vercel CLI (Recommended)**

### **Step 1: Install Vercel CLI**

```bash
npm i -g vercel
# or
pnpm add -g vercel
```

### **Step 2: Login to Vercel**

```bash
vercel login
```

### **Step 3: Link Your Project**

```bash
# Navigate to your project directory
cd /path/to/ReimburseMe

# Link to your Vercel project
vercel link
```

Follow the prompts to select your project.

### **Step 4: Create Your .env File**

1. Copy the template:
   ```bash
   cp .env.example .env
   ```

2. Fill in your actual values in `.env`:
   ```bash
   # Edit .env with your actual secrets
   nano .env
   # or use your preferred editor
   ```

### **Step 5: Push Environment Variables to Vercel**

```bash
# Push all variables from .env to Vercel
vercel env push .env
```

**Options:**
- `--environment production` - Push to production only
- `--environment preview` - Push to preview deployments
- `--environment development` - Push to development
- `--yes` - Skip confirmation prompts

**Example:**
```bash
# Push to all environments
vercel env push .env

# Push to production only
vercel env push .env --environment production

# Push without confirmation
vercel env push .env --yes
```

### **Step 6: Verify Variables**

```bash
# List all environment variables
vercel env ls

# Pull current variables (to verify)
vercel env pull .env.vercel
```

---

## 🖥️ **Method 2: Manual Import via Vercel Dashboard**

### **Step 1: Create Your .env File**

1. Copy the template:
   ```bash
   cp .env.example .env
   ```

2. Fill in your actual values

### **Step 2: Open Vercel Dashboard**

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Select your **ReimburseMe** project
3. Go to **Settings** → **Environment Variables**

### **Step 3: Add Variables Manually**

For each line in your `.env` file:

1. Click **"Add New"**
2. Enter the **Key** (variable name)
3. Enter the **Value** (from your .env file)
4. Select environments: ☑️ Production, ☑️ Preview, ☑️ Development
5. Click **"Save"**

**Tip:** You can copy-paste from your `.env` file line by line.

---

## 🔐 **Method 3: Bulk Import Script**

Create a script to automate the import:

```bash
#!/bin/bash
# import-env-to-vercel.sh

# Check if .env exists
if [ ! -f .env ]; then
    echo "❌ .env file not found!"
    echo "Copy .env.example to .env and fill in your values"
    exit 1
fi

# Check if vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "❌ Vercel CLI not found!"
    echo "Install it with: npm i -g vercel"
    exit 1
fi

# Push environment variables
echo "📤 Pushing environment variables to Vercel..."
vercel env push .env --yes

echo "✅ Environment variables imported successfully!"
echo "Verify with: vercel env ls"
```

Make it executable:
```bash
chmod +x import-env-to-vercel.sh
./import-env-to-vercel.sh
```

---

## 📋 **Quick Reference**

### **Create .env from template:**
```bash
cp .env.example .env
```

### **Edit .env:**
```bash
nano .env
# or
code .env
```

### **Push to Vercel:**
```bash
vercel env push .env
```

### **List variables:**
```bash
vercel env ls
```

### **Pull variables (to verify):**
```bash
vercel env pull .env.vercel
```

### **Remove a variable:**
```bash
vercel env rm VARIABLE_NAME
```

---

## ⚠️ **Security Best Practices**

1. ✅ **Never commit `.env` to Git** - It's already in `.gitignore`
2. ✅ **Use different secrets** for Production, Preview, and Development
3. ✅ **Rotate secrets periodically** (especially AUTH_SECRET)
4. ✅ **Verify variables** after import: `vercel env ls`
5. ✅ **Delete local .env** after importing (optional, for extra security)

---

## 🐛 **Troubleshooting**

### **Error: "Not authenticated"**
```bash
vercel login
```

### **Error: "Project not linked"**
```bash
vercel link
```

### **Error: "Variable already exists"**
- Variables are updated, not duplicated
- Use `vercel env rm VARIABLE_NAME` to remove first, then re-add

### **Variables not showing in deployment**
- Make sure you selected the correct environment (Production/Preview)
- Redeploy after adding variables
- Check variable names (case-sensitive!)

---

## 📚 **Related Documentation**

- [VERCEL_ENV_SETUP.md](./VERCEL_ENV_SETUP.md) - Detailed setup guide
- [VERCEL_ENV_QUICK_REFERENCE.md](./VERCEL_ENV_QUICK_REFERENCE.md) - Quick reference
- [VERCEL_SETUP_WALKTHROUGH.md](./VERCEL_SETUP_WALKTHROUGH.md) - Full deployment guide

---

## 🎯 **Next Steps**

After importing environment variables:

1. ✅ **Verify** variables are set: `vercel env ls`
2. ✅ **Redeploy** your project (variables only apply to new deployments)
3. ✅ **Test** your application: `curl https://your-project.vercel.app/api/health`
4. ✅ **Monitor** deployment logs in Vercel Dashboard

---

**🎉 Done!** Your environment variables are now imported into Vercel.


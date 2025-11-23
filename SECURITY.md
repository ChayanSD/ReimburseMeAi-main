# 🔐 ReimburseMe Security Guide

## Key Protection & Security Measures

### 🔑 **API Key Security**

#### **Key Storage**
- All API keys are stored in environment variables
- Keys are validated on startup for format and strength
- Sensitive keys are encrypted in memory using AES-256-CBC
- Keys are never logged or exposed in error messages

#### **Key Access Control**
- All key access is logged with user ID, operation, and timestamp
- Rate limiting applied per key type and operation
- Suspicious usage patterns are detected and alerted
- Admin-only key rotation endpoint for secure key updates

#### **Key Monitoring**
- Real-time key usage statistics
- Success/failure rates per key type
- Response time monitoring
- Security alerts for unusual patterns

### 🛡️ **Security Features**

#### **Input Validation**
- All user inputs validated with Zod schemas
- HTML sanitization prevents XSS attacks
- SQL injection protection with parameterized queries
- File upload validation and sanitization

#### **Authentication & Authorization**
- JWT-based authentication with secure tokens
- Role-based access control (RBAC)
- Admin-only endpoints protected
- Session management with secure cookies

#### **Rate Limiting**
- User-scoped rate limiting
- Redis-based rate limiting with in-memory fallback
- Different limits for different operations
- Automatic rate limit reset and notifications

#### **Audit Logging**
- Comprehensive audit trail for all operations
- Key access logging with encryption
- Suspicious activity detection
- Security event monitoring

### 🔒 **Environment Security**

#### **Required Environment Variables**
```env
# Database
DATABASE_URL=postgresql://username:password@hostname:port/database

# Authentication (32+ characters)
AUTH_SECRET=your-32-character-random-secret-key

# URLs
AUTH_URL=https://reimbursemeai.com
APP_URL=https://reimbursemeai.com

# API Keys
OPENAI_API_KEY=sk-proj-...
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Admin
ADMIN_EMAILS=admin@reimbursemeai.com,other@domain.com

# Optional
UPSTASH_REDIS_REST_URL=https://...
UPSTASH_REDIS_REST_TOKEN=...
NODE_ENV=production
```

#### **Key Validation**
- OpenAI keys must start with `sk-`
- Stripe keys must start with `sk_` (test) or `sk_live_` (production)
- Webhook secrets must start with `whsec_`
- Auth secrets must be at least 32 characters

### 🚨 **Security Monitoring**

#### **Health Check Endpoint**
```bash
GET /api/health
```
Returns system health including key validation status.

#### **Key Monitoring Dashboard**
```bash
GET /api/admin/key-monitoring
```
Admin-only endpoint for key usage statistics and alerts.

#### **Key Rotation**
```bash
POST /api/admin/rotate-keys
{
  "keyType": "openai",
  "newKey": "sk-new-key-here",
  "reason": "Security rotation"
}
```

### 🛠️ **Security Best Practices**

#### **For Developers**
1. Never commit API keys to version control
2. Use environment variables for all sensitive data
3. Rotate keys regularly (every 90 days)
4. Monitor key usage patterns
5. Use strong, unique keys for each environment

#### **For Production**
1. Use production-grade keys (live Stripe keys)
2. Enable all security features
3. Monitor security alerts regularly
4. Keep dependencies updated
5. Use HTTPS everywhere

#### **For Admins**
1. Regularly review audit logs
2. Monitor key usage statistics
3. Set up security alerts
4. Rotate keys on schedule
5. Review access permissions

### 🔍 **Security Monitoring**

#### **Key Usage Tracking**
- All API key usage is logged
- Success/failure rates tracked
- Response times monitored
- User attribution included

#### **Anomaly Detection**
- Unusual usage patterns flagged
- Rate limit violations logged
- Failed authentication attempts tracked
- Suspicious activity alerts

#### **Audit Trail**
- Complete operation history
- User action tracking
- System event logging
- Security event correlation

### 🚀 **Deployment Security**

#### **Vercel Configuration**
- Security headers configured
- HTTPS enforced
- Environment variables encrypted
- Function-level security

#### **Database Security**
- Connection string encrypted
- User-scoped queries only
- Audit logging enabled
- Regular backups

### 📞 **Security Incident Response**

#### **If Keys Are Compromised**
1. Immediately rotate affected keys
2. Review audit logs for unauthorized access
3. Notify affected users
4. Update security measures
5. Document incident

#### **If Suspicious Activity Detected**
1. Review security alerts
2. Check audit logs
3. Block suspicious IPs if needed
4. Notify security team
5. Update monitoring rules

### 🔐 **Key Rotation Schedule**

- **OpenAI API Key**: Every 90 days
- **Stripe Keys**: Every 90 days
- **Auth Secret**: Every 180 days
- **Webhook Secrets**: Every 90 days

### 📋 **Security Checklist**

- [ ] All environment variables set
- [ ] Keys validated on startup
- [ ] Security headers configured
- [ ] Rate limiting enabled
- [ ] Audit logging active
- [ ] Health checks working
- [ ] Admin access restricted
- [ ] HTTPS enforced
- [ ] Dependencies updated
- [ ] Security monitoring active

---

**For security questions or incidents, contact: admin@reimbursemeai.com**

# 📊 ReimburseMe Database Relations & Joins

**Last Updated:** 2025-01-28

This document outlines all tables, relationships, and common JOIN patterns in the ReimburseMe database.

---

## 🗂️ **Database Tables**

### Core Tables
1. **auth_users** - User accounts and subscription information
2. **receipts** - Expense receipts with OCR data
3. **reports** - Generated expense reports
4. **company_settings** - User company information
5. **audit_log** - System activity tracking
6. **receipts_items** - Detailed line items from receipts

### Subscription Tables
7. **subscription_usage** - Daily usage limits tracking
8. **subscription_events** - Subscription change audit trail
9. **referral_tracking** - Referral rewards tracking
10. **subscription_tiers** - Subscription tier configuration

---

## 🔗 **Foreign Key Relationships**

### 1. **auth_users** (Parent Table)
No foreign keys (root table)

### 2. **receipts**
```sql
user_id INTEGER NOT NULL 
  REFERENCES auth_users(id) 
  ON DELETE CASCADE
```
- **Relationship:** Many receipts belong to one user
- **Delete Behavior:** CASCADE (deleting a user deletes all their receipts)

### 3. **reports**
```sql
user_id INTEGER NOT NULL 
  REFERENCES auth_users(id) 
  ON DELETE CASCADE
```
- **Relationship:** Many reports belong to one user
- **Delete Behavior:** CASCADE

### 4. **company_settings**
```sql
user_id INTEGER NOT NULL 
  REFERENCES auth_users(id) 
  ON DELETE CASCADE
```
- **Relationship:** One or more company settings per user
- **Delete Behavior:** CASCADE

### 5. **audit_log**
```sql
user_id INTEGER 
  REFERENCES auth_users(id) 
  ON DELETE SET NULL
```
- **Relationship:** Many audit logs belong to one user (nullable)
- **Delete Behavior:** SET NULL (audit logs preserved even if user deleted)

### 6. **receipts_items**
```sql
receipt_id INTEGER NOT NULL 
  REFERENCES receipts(id) 
  ON DELETE CASCADE
```
- **Relationship:** Many line items belong to one receipt
- **Delete Behavior:** CASCADE

### 7. **subscription_usage**
```sql
user_id INTEGER NOT NULL 
  REFERENCES auth_users(id) 
  ON DELETE CASCADE
```
- **Relationship:** Many usage records belong to one user
- **Delete Behavior:** CASCADE

### 8. **subscription_events**
```sql
user_id INTEGER NOT NULL 
  REFERENCES auth_users(id) 
  ON DELETE CASCADE
```
- **Relationship:** Many events belong to one user
- **Delete Behavior:** CASCADE

### 9. **referral_tracking**
```sql
referrer_id INTEGER NOT NULL 
  REFERENCES auth_users(id) 
  ON DELETE CASCADE

referred_id INTEGER NOT NULL 
  REFERENCES auth_users(id) 
  ON DELETE CASCADE
```
- **Relationships:** 
  - Many referrals belong to one referrer
  - One referral per referred user (UNIQUE constraint)
- **Delete Behavior:** CASCADE

### 10. **subscription_tiers**
No foreign keys (configuration table)

---

## 🔄 **Common JOIN Patterns**

### 1. **User with Receipts**
```sql
SELECT u.*, r.*
FROM auth_users u
LEFT JOIN receipts r ON r.user_id = u.id
WHERE u.id = $userId;
```

### 2. **User with Reports**
```sql
SELECT u.*, r.*
FROM auth_users u
LEFT JOIN reports r ON r.user_id = u.id
WHERE u.id = $userId;
```

### 3. **Receipt with Line Items**
```sql
SELECT r.*, ri.*
FROM receipts r
LEFT JOIN receipts_items ri ON ri.receipt_id = r.id
WHERE r.id = $receiptId AND r.user_id = $userId;
```

### 4. **User with Company Settings**
```sql
SELECT u.*, cs.*
FROM auth_users u
LEFT JOIN company_settings cs ON cs.user_id = u.id
WHERE u.id = $userId;
```

### 5. **User with Subscription Info (Complex JOIN)**
```sql
SELECT 
  u.*,
  st.tier_name,
  st.display_name,
  st.features,
  su.usage_count,
  su.feature
FROM auth_users u
LEFT JOIN subscription_tiers st ON st.tier_name = u.subscription_tier
LEFT JOIN subscription_usage su ON su.user_id = u.id 
  AND su.reset_date::DATE = CURRENT_DATE
WHERE u.id = $userId;
```

### 6. **User with Referral Tracking**
```sql
SELECT 
  u.*,
  rt.referred_id,
  rt.status,
  rt.reward_type,
  referred.email AS referred_email
FROM auth_users u
LEFT JOIN referral_tracking rt ON rt.referrer_id = u.id
LEFT JOIN auth_users referred ON referred.id = rt.referred_id
WHERE u.id = $userId;
```

### 7. **User with Subscription Events History**
```sql
SELECT 
  u.*,
  se.event_type,
  se.old_tier,
  se.new_tier,
  se.old_status,
  se.new_status,
  se.created_at AS event_date
FROM auth_users u
LEFT JOIN subscription_events se ON se.user_id = u.id
WHERE u.id = $userId
ORDER BY se.created_at DESC;
```

### 8. **Receipts with User Info (Admin View)**
```sql
SELECT 
  r.*,
  u.email,
  u.first_name,
  u.last_name,
  u.subscription_tier
FROM receipts r
INNER JOIN auth_users u ON u.id = r.user_id
WHERE r.receipt_date BETWEEN $startDate AND $endDate;
```

### 9. **Complete User Dashboard Query**
```sql
SELECT 
  u.id,
  u.email,
  u.first_name,
  u.last_name,
  u.subscription_tier,
  u.subscription_status,
  u.trial_end,
  u.stripe_customer_id,
  COUNT(DISTINCT r.id) AS receipt_count,
  COUNT(DISTINCT rep.id) AS report_count,
  COALESCE(SUM(r.amount), 0) AS total_spent,
  COUNT(DISTINCT cs.id) AS company_settings_count,
  su_receipts.usage_count AS receipts_used_today,
  su_reports.usage_count AS reports_used_today
FROM auth_users u
LEFT JOIN receipts r ON r.user_id = u.id
LEFT JOIN reports rep ON rep.user_id = u.id
LEFT JOIN company_settings cs ON cs.user_id = u.id
LEFT JOIN subscription_usage su_receipts 
  ON su_receipts.user_id = u.id 
  AND su_receipts.feature = 'receipt_uploads' 
  AND su_receipts.reset_date::DATE = CURRENT_DATE
LEFT JOIN subscription_usage su_reports 
  ON su_reports.user_id = u.id 
  AND su_reports.feature = 'report_exports' 
  AND su_reports.reset_date::DATE = CURRENT_DATE
WHERE u.id = $userId
GROUP BY 
  u.id, 
  u.email, 
  u.first_name, 
  u.last_name, 
  u.subscription_tier,
  u.subscription_status,
  u.trial_end,
  u.stripe_customer_id,
  su_receipts.usage_count,
  su_reports.usage_count;
```

### 10. **Referral Network Query**
```sql
SELECT 
  referrer.id AS referrer_id,
  referrer.email AS referrer_email,
  referred.id AS referred_id,
  referred.email AS referred_email,
  rt.referral_code,
  rt.status,
  rt.reward_type,
  rt.reward_value,
  rt.created_at AS referral_date
FROM referral_tracking rt
INNER JOIN auth_users referrer ON referrer.id = rt.referrer_id
INNER JOIN auth_users referred ON referred.id = rt.referred_id
WHERE rt.referrer_id = $userId OR rt.referred_id = $userId;
```

---

## 📈 **Entity Relationship Diagram**

```
auth_users (1)
    │
    ├─── receipts (*) ─────── receipts_items (*)
    │
    ├─── reports (*)
    │
    ├─── company_settings (*)
    │
    ├─── audit_log (*)
    │
    ├─── subscription_usage (*)
    │
    ├─── subscription_events (*)
    │
    ├─── referral_tracking (*) ──── auth_users (referred) (*)
    │
    └─── subscription_tiers (1) [via tier_name]
```

---

## 🔍 **Key Relationship Patterns**

### One-to-Many Relationships
- `auth_users` → `receipts` (1:N)
- `auth_users` → `reports` (1:N)
- `auth_users` → `company_settings` (1:N)
- `auth_users` → `audit_log` (1:N)
- `auth_users` → `subscription_usage` (1:N)
- `auth_users` → `subscription_events` (1:N)
- `auth_users` → `referral_tracking` (1:N as referrer)
- `receipts` → `receipts_items` (1:N)

### Many-to-One Relationships
- `receipts` → `auth_users` (N:1)
- `reports` → `auth_users` (N:1)
- `company_settings` → `auth_users` (N:1)
- `audit_log` → `auth_users` (N:1, nullable)
- `subscription_usage` → `auth_users` (N:1)
- `subscription_events` → `auth_users` (N:1)
- `referral_tracking` → `auth_users` (N:1 as referrer)
- `referral_tracking` → `auth_users` (N:1 as referred)
- `receipts_items` → `receipts` (N:1)
- `auth_users` → `subscription_tiers` (N:1 via tier_name)

### Self-Referencing Relationships
- `referral_tracking.referrer_id` → `auth_users.id`
- `referral_tracking.referred_id` → `auth_users.id`

---

## 📝 **Notes**

1. **Cascade Deletes:** Most relationships use `ON DELETE CASCADE` to ensure data consistency when users are deleted.

2. **Audit Preservation:** `audit_log.user_id` uses `ON DELETE SET NULL` to preserve audit records even after user deletion.

3. **Unique Constraints:**
   - `referral_tracking.referred_id` - UNIQUE (one referral per user)
   - `auth_users.referral_code` - UNIQUE
   - `auth_users.email` - UNIQUE

4. **Composite Keys:**
   - `subscription_usage(user_id, feature, reset_date::DATE)` - UNIQUE

5. **Common JOIN Types:**
   - **LEFT JOIN**: Used when you want all users even if they have no related records
   - **INNER JOIN**: Used when you only want users with related records
   - **Self-JOIN**: Used in referral_tracking to get referrer and referred user info

6. **Indexes:** All foreign keys are indexed for query performance.

---

## 🎯 **Best Practices for Queries**

1. **Always scope by user_id:** All queries should include `WHERE user_id = $userId` to prevent data leakage
2. **Use parameterized queries:** Never use string concatenation for SQL
3. **Use appropriate JOIN types:** LEFT JOIN for optional relationships, INNER JOIN for required
4. **Leverage indexes:** Use indexed columns (user_id, receipt_date, etc.) in WHERE clauses
5. **Limit result sets:** Use LIMIT for pagination on large datasets
6. **Consider composite indexes:** For queries filtering by multiple columns (user_id + receipt_date)

---

**Generated:** 2025-01-28  
**Schema Version:** Bootstrap + Subscription Migration (2025-01-28)


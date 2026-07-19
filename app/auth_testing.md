# Auth Testing Playbook

## Step 1: MongoDB Verification

```bash
mongosh
use <database_name>
db.users.find({role: "admin"}).pretty()
db.users.findOne({role: "admin"}, {password_hash: 1})
```

**Verify:**
- bcrypt hash starts with `$2b$`
- Indexes exist on:
  - users.email (unique)
  - login_attempts.identifier
  - password_reset_tokens.expires_at (TTL)

## Step 2: API Testing

### Test Login
```bash
curl -c cookies.txt -X POST http://localhost:8001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"admin123"}'
```

### Check Cookies
```bash
cat cookies.txt
```

### Test Authenticated Endpoint
```bash
curl -b cookies.txt http://localhost:8001/api/auth/me
```

**Expected Results:**
- Login should return the user object
- Cookies should contain `access_token` and `refresh_token`
- `/me` endpoint should return user data using the cookies

## Step 3: Brute Force Protection Test

### Attempt 6 Failed Logins
```bash
for i in {1..6}; do
  curl -X POST http://localhost:8001/api/auth/login \
    -H "Content-Type: application/json" \
    -d '{"email":"admin@example.com","password":"wrongpassword"}'
  echo "\nAttempt $i"
done
```

**Expected:**
- First 5 attempts should return 401 with "Invalid credentials"
- 6th attempt should return 429 with "Too many failed attempts"

## Step 4: Logout Test
```bash
curl -b cookies.txt -c cookies.txt \
  -X POST http://localhost:8001/api/auth/logout
```

**Expected:**
- Cookies should be cleared
- Subsequent `/me` call should return 401

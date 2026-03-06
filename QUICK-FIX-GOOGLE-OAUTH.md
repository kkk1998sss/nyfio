# Quick Fix: Google OAuth Error 401

## The Problem

You're seeing:
```
Error 401: invalid_client
The OAuth client was not found.
```

## Quick Solution (5 minutes)

### 1. Get Google OAuth Credentials

1. Go to: https://console.cloud.google.com/apis/credentials
2. Click **"+ CREATE CREDENTIALS"** → **"OAuth client ID"**
3. If asked, select **"Web application"**
4. Add these redirect URIs:
   ```
   http://localhost:3000/api/auth/callback/google
   ```
5. Click **"Create"**
6. **Copy the Client ID and Client Secret**

### 2. Update Your `.env.local` File

Open `ecommerce-app/.env.local` and replace these lines:

```env
GOOGLE_CLIENT_ID=your-actual-client-id-here
GOOGLE_CLIENT_SECRET=your-actual-client-secret-here
```

**Example:**
```env
GOOGLE_CLIENT_ID=123456789-abc123def456.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-abc123def456xyz789
```

### 3. Restart Your Server

```bash
# Stop the server (Ctrl+C)
# Then restart:
cd ecommerce-app
npm run dev
```

### 4. Test

1. Go to http://localhost:3000/login
2. Click "Continue with Google"
3. Should work now! ✅

---

## Still Not Working?

### Check These:

1. **No quotes around values** in `.env.local`:
   ```env
   # ✅ Correct
   GOOGLE_CLIENT_ID=123456789-abc.apps.googleusercontent.com
   
   # ❌ Wrong
   GOOGLE_CLIENT_ID="123456789-abc.apps.googleusercontent.com"
   ```

2. **File is named `.env.local`** (not `.env` or `.env.example`)

3. **Server was restarted** after changing `.env.local`

4. **Redirect URI matches exactly** in Google Console:
   ```
   http://localhost:3000/api/auth/callback/google
   ```

---

## Need More Help?

See `GOOGLE-OAUTH-SETUP.md` for detailed step-by-step instructions.

# Google OAuth Setup Checklist

## ✅ Step-by-Step Checklist

### 1. Google Cloud Console Setup
- [ ] Go to https://console.cloud.google.com/
- [ ] Create new project or select existing
- [ ] Enable Google Identity API (or Google+ API)
- [ ] Configure OAuth consent screen
  - [ ] App name: NYFIO
  - [ ] Support email: sharmakundan227@gmail.com
  - [ ] Add test user: sharmakundan227@gmail.com
- [ ] Create OAuth 2.0 Client ID
  - [ ] Type: Web application
  - [ ] Name: NYFIO Web Client
  - [ ] Authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
  - [ ] Copy Client ID
  - [ ] Copy Client Secret

### 2. Update Environment Variables
- [ ] Open `ecommerce-app/.env.local`
- [ ] Replace `GOOGLE_CLIENT_ID` with your actual Client ID
- [ ] Replace `GOOGLE_CLIENT_SECRET` with your actual Client Secret
- [ ] Save the file
- [ ] Verify no quotes around values
- [ ] Verify file is named `.env.local` (not `.env`)

### 3. Restart Server
- [ ] Stop dev server (Ctrl+C)
- [ ] Run `npm run dev` again
- [ ] Verify server starts without errors

### 4. Test
- [ ] Go to http://localhost:3000/login
- [ ] Click "Continue with Google"
- [ ] Should redirect to Google login
- [ ] After login, should redirect back to app
- [ ] User should be logged in

### 5. Production Setup (Vercel)
- [ ] Add redirect URI for production: `https://your-app.vercel.app/api/auth/callback/google`
- [ ] Add `GOOGLE_CLIENT_ID` to Vercel environment variables
- [ ] Add `GOOGLE_CLIENT_SECRET` to Vercel environment variables
- [ ] Update `NEXTAUTH_URL` to your Vercel domain
- [ ] Deploy and test

---

## 🔍 Troubleshooting

### Still seeing "invalid_client"?

1. **Check `.env.local` file:**
   ```bash
   # Should look like this (no quotes):
   GOOGLE_CLIENT_ID=123456789-abc.apps.googleusercontent.com
   GOOGLE_CLIENT_SECRET=GOCSPX-abc123def456
   ```

2. **Verify redirect URI in Google Console:**
   - Must be exactly: `http://localhost:3000/api/auth/callback/google`
   - No trailing slash
   - Correct protocol (http for localhost)

3. **Check server logs:**
   - Look for any errors about missing environment variables
   - Verify `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` are loaded

4. **Restart completely:**
   ```bash
   # Kill all node processes
   # Then restart:
   cd ecommerce-app
   npm run dev
   ```

---

## 📝 Your Current Values

Check these in your `.env.local`:

```env
GOOGLE_CLIENT_ID=your-google-client-id          ← Should be real value
GOOGLE_CLIENT_SECRET=your-google-client-secret  ← Should be real value
```

If you see "your-google-client-id", you need to replace it with actual values from Google Cloud Console.

---

## 🚀 Quick Links

- [Google Cloud Console](https://console.cloud.google.com/)
- [Create OAuth Client](https://console.cloud.google.com/apis/credentials)
- [OAuth Consent Screen](https://console.cloud.google.com/apis/credentials/consent)

---

## Need Help?

See `GOOGLE-OAUTH-SETUP.md` for detailed instructions with screenshots.

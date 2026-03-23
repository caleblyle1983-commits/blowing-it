# Blowing It - Deployment Guide

## Overview
This guide walks you through deploying the Blowing It web app to your blowingit.com domain using Vercel (frontend) and DreamHost MySQL (backend).

---

## Step 1: Set Up MySQL Database on DreamHost

### 1a. Create Database in DreamHost Control Panel
1. Log in to your DreamHost control panel (panel.dreamhost.com)
2. Go to **Databases → MySQL Databases**
3. Click **Create a new MySQL database**
   - **Database name:** `blowing_it`
   - Click **Create database now**
4. Note the hostname (usually something like `mysql.dreamhost.com` or a specific server)

### 1b. Create MySQL User
1. In the same MySQL Databases section, scroll to **Users**
2. Click **Create a new MySQL user**
   - **Username:** `blowing_user`
   - **Password:** Use a strong password (save this!)
   - **Host:** Should default to your server (e.g., `%.dreamhost.com`)
3. Click **Create user now**

### 1c. Grant User Permissions
1. Find your new database in the MySQL Databases list
2. Under **Users with access**, add `blowing_user`
3. Check all permissions (SELECT, INSERT, UPDATE, DELETE, CREATE, DROP, etc.)
4. Click the checkbox and confirm

### 1d. Create Tables in phpMyAdmin
1. Go to **Databases → MySQL Databases** and click **phpMyAdmin** next to your database
2. You should be logged in automatically
3. Click on your `blowing_it` database from the left sidebar
4. Go to the **SQL** tab
5. Copy and paste the contents of `db/stories-schema-mysql.sql` from your project
6. Click **Go** to execute
7. You should see "0 rows affected" - this is correct (table creation, not data insertion)

### 1e. Import Seed Stories
1. Still in phpMyAdmin, go to the **SQL** tab again
2. Copy and paste the contents of `db/seed-stories.sql`
3. Click **Go** to execute
4. You should see "20 rows affected" confirming 20 stories were inserted

---

## Step 2: Set Up Environment Variables Locally

### 2a. Create .env.local File
1. In your `C:\Users\caleb\blowing-it` folder, create a new file named `.env.local`
2. Copy the contents from `.env.local.example`
3. Fill in your actual DreamHost credentials:
```
DATABASE_HOST=mysql.dreamhost.com
DATABASE_USER=blowing_user
DATABASE_PASSWORD=your_password_here
DATABASE_NAME=blowing_it
```
**DO NOT commit `.env.local` to GitHub** (it's already in `.gitignore`)

### 2b. Install Dependencies
1. Open PowerShell in `C:\Users\caleb\blowing-it`
2. Run: `npm install`
3. This will install `mysql2` and all other dependencies

### 2c. Test Locally (Optional)
1. Run: `npm run dev`
2. Visit `http://localhost:3000`
3. Try submitting a story - it should save to your DreamHost database

---

## Step 3: Push Code to GitHub

### 3a. Initialize Git (if not already done)
```
git init
git add .
git commit -m "Initial Blowing It deployment"
```

### 3b. Create GitHub Repository
1. Go to [github.com](https://github.com) and create a new repository `blowing-it`
2. **DO NOT initialize with README** (you already have files)
3. Copy the git remote URL from GitHub

### 3c. Push to GitHub
```
git remote add origin https://github.com/YOUR_USERNAME/blowing-it.git
git branch -M main
git push -u origin main
```

---

## Step 4: Deploy to Vercel

### 4a. Connect GitHub to Vercel
1. Go to [vercel.com](https://vercel.com) and sign up/log in
2. Click **New Project**
3. Click **Import Git Repository**
4. Authorize your GitHub account
5. Select the `blowing-it` repository

### 4b. Configure Environment Variables in Vercel
1. Before clicking **Deploy**, you'll see **Environment Variables**
2. Add these variables (same values as your `.env.local`):
   - **DATABASE_HOST**: `mysql.dreamhost.com`
   - **DATABASE_USER**: `blowing_user`
   - **DATABASE_PASSWORD**: `your_password_here`
   - **DATABASE_NAME**: `blowing_it`
3. Click **Deploy**

### 4c. Wait for Build
- Vercel will build your Next.js app (takes ~2-3 minutes)
- You'll see a deployment URL like `https://blowing-it-abc123.vercel.app`

---

## Step 5: Point Your Domain to Vercel

### 5a. Update DNS in DreamHost
1. Log into DreamHost control panel
2. Go to **Domains → Manage Domains**
3. Find `blowingit.com` and click **DNS** (or go to **DNS → Custom DNS**)
4. Note the nameservers DreamHost shows
5. Copy Vercel's nameservers (shown in your Vercel project settings under **Domains**)

**Alternative (easier): Use DreamHost DNS with Vercel CNAME**
1. In Vercel, go to your project **Settings → Domains**
2. Add `blowingit.com`
3. Vercel will give you DNS records to add
4. In DreamHost panel, add these records as CNAME entries

### 5b. Verify Domain
- Wait 5-10 minutes for DNS to propagate
- Visit `https://blowingit.com` - you should see your app!

---

## Step 6: Mobile App (Optional)

### 6a. Update Mobile API Base URL (if needed)
In `blowing-it-mobile/App.js`, ensure API calls point to your Vercel domain:
```javascript
const API_BASE_URL = 'https://blowingit.com/api/stories';
```

### 6b. Deploy Mobile App
- For iOS: Use EAS (Expo Application Services)
- For Android: Use EAS or generate APK
- See Expo documentation for detailed steps

---

## Troubleshooting

### ❌ "Can't connect to database"
- Verify `.env.local` has correct DATABASE_HOST, DATABASE_USER, DATABASE_PASSWORD
- Check DreamHost user has access to database
- Test connection: `mysql -h mysql.dreamhost.com -u blowing_user -p` (enter password)

### ❌ "Table doesn't exist"
- Verify `stories-schema-mysql.sql` was executed in phpMyAdmin
- Check that you're querying the `blowing_it` database

### ❌ "Vercel deployment fails"
- Check **Deployments** tab for error logs
- Verify environment variables are set in Vercel dashboard
- Ensure `package.json` has `mysql2` dependency

### ❌ "Domain not working after 10 minutes"
- Clear browser cache or open in incognito mode
- Check DNS propagation: [dnschecker.org](https://dnschecker.org)
- Verify Vercel domain settings match DreamHost DNS changes

---

## Files Reference

- **SQL Schema:** `db/stories-schema-mysql.sql` (run first)
- **Seed Data:** `db/seed-stories.sql` (run second)
- **Environment Template:** `.env.local.example` (copy to `.env.local`)
- **API Route:** `src/app/api/stories/route.ts` (handles GET/POST)
- **Feed Component:** `src/components/MainFeed.tsx` (fetches from API)

---

## Next Steps After Deployment

1. ✅ Test the website at blowingit.com
2. ✅ Submit a story and verify it saves to database
3. ✅ Test filtering and search
4. ✅ Deploy mobile app (separate process)
5. ✅ Monitor Vercel analytics and DreamHost database usage
6. ✅ Set up error monitoring (optional: Sentry, LogRocket)

---

**Estimated Time:** 15-30 minutes total  
**Status:** Ready to deploy!

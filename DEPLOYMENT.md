# HAINAN Hardware — Deployment Guide for Hostinger

## Prerequisites
- Hostinger Business or Cloud Hosting plan (for Node.js + MySQL support)
- GitHub repository with the project code
- Node.js 18+ available on the hosting plan

## Step 1: Database Setup
1. Log in to Hostinger hPanel
2. Go to **Databases** → **MySQL Databases**
3. Create a new database (e.g., `hainan_hardware`)
4. Create a database user and assign it to the database
5. Note down: database name, username, password, and host

## Step 2: Environment Variables
Create a `.env` file on your local machine (or set these in hPanel):
```env
DATABASE_URL="mysql://username:password@localhost:3306/hainan_hardware"
NEXTAUTH_SECRET="generate-a-random-secret-min-32-chars"
NEXTAUTH_URL="https://hainanhardware.com"
ADMIN_EMAIL="admin@hainanhardware.com"
ADMIN_PASSWORD="your-secure-password"
ADMIN_NAME="HAINAN Admin"
NEXT_PUBLIC_SITE_URL="https://hainanhardware.com"
```

Generate a secure NEXTAUTH_SECRET:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Step 3: GitHub Setup
1. Push your code to a GitHub repository
2. Make sure `.env` is in `.gitignore` (never commit secrets!)
3. Push `package.json`, `package-lock.json`, and all source code

## Step 4: Deploy on Hostinger
1. In hPanel, go to **Advanced** → **Node.js** (or **Website** → **Node.js App**)
2. Click **Create Application**
3. Set:
   - **Node.js version**: 18+
   - **Application root**: `/public_html` (or your preferred directory)
   - **Application URL**: `hainanhardware.com`
   - **Startup file**: `server.js`
4. Click **Create**
5. In the app settings, set:
   - **Build command**: `npm install && npx prisma generate && npx prisma db push && npm run build`
   - **Start command**: `npm run start`
6. Add environment variables in the Hostinger panel
7. Click **Save** and then **Restart** the application

## Step 5: Database Migration
After first deploy, run these commands in Hostinger's terminal or SSH:
```bash
npx prisma generate
npx prisma db push
npm run db:seed
```

This will:
- Generate the Prisma client
- Create all database tables
- Seed the admin user and sample products

## Step 6: Custom Domain
1. In hPanel, go to **Domains** → **DNS Zone Editor**
2. Make sure `hainanhardware.com` points to your hosting
3. SSL certificate should be auto-provisioned (or enable it manually)

## Step 7: Post-Deploy Checklist
- [ ] Visit `https://hainanhardware.com` — public site loads
- [ ] Visit `https://hainanhardware.com/admin/login` — admin login works
- [ ] Log in with admin credentials
- [ ] Add a test product via admin panel
- [ ] Verify the product shows on the public site
- [ ] Check sitemap at `https://hainanhardware.com/sitemap.xml`
- [ ] Check robots.txt at `https://hainanhardware.com/robots.txt`

## Image Storage Note
Hostinger's managed Node.js hosting may not guarantee persistent file storage between deployments. For production:
1. **Option A**: Use Cloudinary free tier (recommended) — update image URLs to Cloudinary CDN
2. **Option B**: Use Hostinger's file manager to upload images to `/public/uploads/` — but this may not persist across deploys
3. **Option C**: Use a VPS plan instead of managed hosting for persistent local storage

## Updating the Site
After making code changes:
1. Push to GitHub
2. In Hostinger hPanel, click **Redeploy**
3. The app will rebuild and restart automatically

## Troubleshooting
- **500 errors**: Check the application logs in hPanel → Node.js → Logs
- **Database connection errors**: Verify DATABASE_URL in environment variables
- **Build failures**: Check Node.js version is 18+
- **Admin login issues**: Re-run `npm run db:seed` to reset admin password
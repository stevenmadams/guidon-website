# 🚀 Deploy to Vercel - Step by Step Guide

## Prerequisites
- A GitHub account
- Git installed on your machine

## Step 1: Create GitHub Repository

### 1.1 Initialize Git (if not already done)
```bash
cd "/Users/stevenadams/🚩 Guidon/Website"
git init
git add .
git commit -m "Initial commit: Guidon Ministries website"
```

### 1.2 Create GitHub Repo
1. Go to https://github.com/new
2. Repository name: `guidon-website` (or whatever you prefer)
3. **Private** or Public (your choice)
4. **DON'T** check "Initialize with README"
5. Click "Create repository"

### 1.3 Push to GitHub
Replace `YOUR-USERNAME` with your GitHub username:
```bash
git remote add origin https://github.com/YOUR-USERNAME/guidon-website.git
git branch -M main
git push -u origin main
```

---

## Step 2: Deploy to Vercel

### 2.1 Sign Up / Login
1. Go to https://vercel.com
2. Click "Sign Up" or "Login"
3. **Sign in with GitHub** (recommended)

### 2.2 Import Your Project
1. Click "Add New..." → "Project"
2. Click "Import" next to your `guidon-website` repository
3. Vercel will auto-detect it's a static site

### 2.3 Configure Project
- **Framework Preset**: Other (or leave auto-detected)
- **Root Directory**: `./` (default)
- **Build Command**: Leave empty (no build needed)
- **Output Directory**: `./` (it's already built)

### 2.4 Deploy!
Click "Deploy" and wait ~30 seconds 🎉

---

## Step 3: Test Your Clean URLs

Once deployed, Vercel gives you a URL like:
`https://guidon-website-abc123.vercel.app`

Test these URLs:
- ✅ `https://your-site.vercel.app/adams`
- ✅ `https://your-site.vercel.app/hill`

They should work perfectly!

---

## Step 4: Add Custom Domain (Optional)

### 4.1 In Vercel Dashboard
1. Go to your project
2. Click "Settings" → "Domains"
3. Add your domain (e.g., `guidon.faith`)

### 4.2 Update DNS
Vercel will give you DNS records to add:

**If using Cloudflare, GoDaddy, etc:**
- Add `A` record: `76.76.21.21`
- Add `CNAME` record: `cname.vercel-dns.com`

**Or** use Vercel nameservers (easier):
- `ns1.vercel-dns.com`
- `ns2.vercel-dns.com`

### 4.3 Wait for SSL
Vercel automatically provisions SSL (https://). Takes ~5 minutes.

---

## Step 5: Automatic Deployments

Now every time you push to GitHub:
```bash
git add .
git commit -m "Updated content"
git push
```

Vercel **automatically deploys** in ~30 seconds! 🚀

---

## Adding More Clean URLs

### When you add more missionaries or locations:

1. **Update JSON files** (`data/missionaries.json`, `data/locations.json`)
2. **Add to `vercel.json`**:

```json
{
  "rewrites": [
    {
      "source": "/adams",
      "destination": "/missionary.html?slug=adams"
    },
    {
      "source": "/johnson",
      "destination": "/missionary.html?slug=johnson"
    },
    {
      "source": "/hill",
      "destination": "/location.html?slug=hill"
    },
    {
      "source": "/travis",
      "destination": "/location.html?slug=travis"
    }
  ]
}
```

3. **Commit and push**:
```bash
git add .
git commit -m "Added new missionary/location"
git push
```

Done! Vercel redeploys automatically.

---

## Pro Tips

### Preview Deployments
Create a branch to test changes:
```bash
git checkout -b feature/new-design
# Make changes
git add .
git commit -m "Testing new design"
git push origin feature/new-design
```

Vercel creates a **preview URL** so you can test before merging!

### Environment Variables
If you ever need secrets (API keys, etc.):
1. Vercel Dashboard → Settings → Environment Variables
2. Add variables
3. Access in your code

### Rollbacks
Something break? 
1. Vercel Dashboard → Deployments
2. Find the last working version
3. Click "..." → "Promote to Production"

Instant rollback! ⚡

---

## Troubleshooting

### Clean URLs not working?
- Check `vercel.json` syntax (use JSON validator)
- Make sure slugs match exactly (case-sensitive)
- Redeploy: `vercel --prod` from CLI

### CSS/JS not loading?
- Check file paths are relative (start with `./` or `/`)
- Clear browser cache (Cmd+Shift+R on Mac)

### Need help?
- Vercel Docs: https://vercel.com/docs
- Vercel Support: https://vercel.com/support

---

## Cost

**Free Forever Plan Includes:**
- 100 GB bandwidth/month
- Unlimited deployments
- Automatic SSL
- Preview deployments
- Custom domains

This is MORE than enough for most ministry websites! 🙏

---

## Next Steps After Deployment

1. ✅ Test all pages and links
2. ✅ Add Google Analytics (if desired)
3. ✅ Set up custom domain
4. ✅ Share with your team!
5. ✅ Consider adding a CMS later (Sanity, Contentful) for easier updates

---

Happy deploying! 🎉


# SEO & Analytics Setup Guide

## 🎯 Quick Start Checklist

### 1. Google Analytics 4 (GA4)
- [ ] Create GA4 property at https://analytics.google.com
- [ ] Get your Measurement ID (G-XXXXXXXXXX)
- [ ] Add tracking code to all pages

### 2. Google Search Console
- [ ] Verify site at https://search.google.com/search-console
- [ ] Submit sitemap
- [ ] Monitor performance

### 3. Social Media Meta Tags
- [ ] Already implemented ✅
- [ ] Update with your social media images

### 4. Structured Data
- [ ] Already implemented ✅
- [ ] Test at https://search.google.com/test/rich-results

---

## 📊 Step 1: Google Analytics Setup

### Get Your Tracking ID
1. Go to https://analytics.google.com
2. Create account → Add property
3. Property name: "Guidon Ministries"
4. Copy your Measurement ID (looks like `G-XXXXXXXXXX`)

### Add to Your Site
I've already added the placeholder code. Just replace `G-XXXXXXXXXX` with your actual ID in the file `components/analytics.html`.

---

## 🔍 Step 2: Google Search Console

### Verify Your Site
1. Go to https://search.google.com/search-console
2. Add property: `https://guidon.faith` (or your domain)
3. Verify via:
   - **HTML file upload** (easiest)
   - DNS verification
   - Google Analytics

### Submit Your Sitemap
After verification, submit: `https://guidon.faith/sitemap.xml`

---

## 📱 Step 3: Social Media Optimization

### Create Share Images
- **Size:** 1200 × 630 pixels
- **Format:** JPG or PNG
- **Location:** `assets/images/social/og-image.jpg`

**What to include:**
- Guidon logo
- Tagline: "Trained in Truth. Deployed for Christ"
- Background: Military-themed or your flag

### Update Image Paths
Once you have the image, update in `components/head-meta.html`:
```html
<meta property="og:image" content="https://guidon.faith/assets/images/social/og-image.jpg">
```

---

## 🏆 SEO Best Practices Already Implemented

✅ **Semantic HTML** - Proper heading hierarchy  
✅ **Meta descriptions** - Unique per page  
✅ **Alt text** - All images have descriptions  
✅ **Mobile responsive** - Works on all devices  
✅ **Fast loading** - Optimized CSS/JS  
✅ **Clean URLs** - `/adams` instead of `?id=123`  
✅ **Sitemap** - Auto-generated  
✅ **Robots.txt** - Search engine instructions  
✅ **Structured data** - Organization & contact info  
✅ **Open Graph** - Social media previews  

---

## 🚀 Advanced Optimizations

### 1. Performance Score
Test at: https://pagespeed.web.dev

**Target scores:**
- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 100

### 2. Image Optimization
- Use WebP format when possible
- Compress images before upload
- Lazy load images below the fold

### 3. Add Schema Markup
Already added! Includes:
- Organization info
- Contact details
- Social profiles

### 4. Internal Linking
- Link related pages
- Use descriptive anchor text
- Add breadcrumbs (optional)

---

## 📈 Monitoring & Reporting

### Weekly Checks
- Google Search Console: Click-through rates
- Google Analytics: Top pages, user behavior
- Page speed: Performance scores

### Monthly Reviews
- Top keywords ranking
- Traffic sources
- Conversion goals (donations, contact forms)

### Set Up Goals
In Google Analytics:
1. Contact form submissions
2. Donation button clicks
3. Newsletter signups
4. Page scroll depth

---

## 🎨 Local SEO (If Applicable)

### Google Business Profile
1. Create at https://business.google.com
2. Add your locations
3. Link to website
4. Add photos
5. Respond to reviews

---

## 🔧 Technical SEO Checklist

✅ **HTTPS enabled** (via Vercel)  
✅ **Canonical URLs** implemented  
✅ **XML Sitemap** generated  
✅ **Robots.txt** configured  
✅ **404 page** custom design  
✅ **Fast server response** (Vercel CDN)  
✅ **Mobile-friendly** (responsive design)  
✅ **Structured data** (JSON-LD)  

---

## 📝 Content SEO Tips

### Blog Posts (Future)
If you add a blog:
- Target specific keywords
- 1000+ words per post
- Internal links to other pages
- Call-to-actions

### Page Titles
Format: `[Page Name] - Guidon Ministries`

Examples:
- ✅ "Board of Directors - Guidon Ministries"
- ✅ "Donate - Guidon Ministries"
- ❌ "Page 1" or "Untitled"

### Meta Descriptions
- 150-160 characters
- Include main keyword
- Call to action
- Unique per page

---

## 🎯 Conversion Optimization

### Forms
- ✅ Contact form working
- ✅ Inline success messages
- ✅ Clear CTAs

### Analytics Events to Track
- Newsletter signups
- Donation clicks
- Contact form submissions
- Social media clicks
- External link clicks

---

## 🔐 Privacy & Compliance

### Cookie Consent
If using analytics, add a cookie banner:
- Inform users about cookies
- Allow opt-out
- Link to privacy policy

### Privacy Policy
Create a privacy policy page covering:
- What data you collect
- How you use it
- Third-party services (GA4)
- Contact information

---

## 📞 Support Resources

- **Google Analytics Help:** https://support.google.com/analytics
- **Search Console Help:** https://support.google.com/webmasters
- **Schema.org Docs:** https://schema.org
- **PageSpeed Insights:** https://pagespeed.web.dev
- **Structured Data Testing:** https://search.google.com/test/rich-results

---

## ✨ Next Steps

1. **Today:** Set up Google Analytics & Search Console
2. **This Week:** Create social share images
3. **This Month:** Monitor performance & optimize
4. **Ongoing:** Create quality content, build backlinks

Your site is already optimized for SEO! Just add your analytics tracking code and you're ready to go! 🚀


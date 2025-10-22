# Contact Form Setup Guide

Your contact form is configured to use **Web3Forms** - a free, simple service that sends form submissions directly to your email.

## 🚀 Quick Setup (5 minutes)

### Step 1: Get Your Access Key

1. Go to **https://web3forms.com**
2. Enter your email: **steven@guidon.faith**
3. Click "Get Access Key"
4. Check your email for the access key

### Step 2: Add Access Key to Form

1. Open `contact.html`
2. Find this line:
   ```html
   <input type="hidden" name="access_key" value="YOUR_ACCESS_KEY_HERE">
   ```
3. Replace `YOUR_ACCESS_KEY_HERE` with your actual key
4. Save the file

### Step 3: Update Redirect URL (Optional)

Find this line:
```html
<input type="hidden" name="redirect" value="https://guidon-website.vercel.app/thank-you.html">
```

Change the URL to your actual domain once deployed:
```html
<input type="hidden" name="redirect" value="https://guidon.faith/thank-you.html">
```

### Step 4: Create Thank You Page (Optional)

Create `thank-you.html` for a nice confirmation message after form submission.

### Step 5: Deploy!

```bash
git add .
git commit -m "Add Web3Forms integration to contact form"
git push
```

---

## ✨ Features

✅ **Free Forever** - No credit card, no limits  
✅ **Spam Protection** - Built-in honeypot and validation  
✅ **Email Notifications** - Instant email to steven@guidon.faith  
✅ **No Backend Required** - Works with static sites  
✅ **GDPR Compliant** - No data stored on their servers  

---

## 📧 What Happens When Someone Submits?

1. User fills out form and clicks "Send Message"
2. Web3Forms processes the submission
3. **You receive an email** with all the details at steven@guidon.faith
4. User is redirected to thank-you page (or sees success message)

---

## 🎨 Email Format

You'll receive emails that look like:

```
From: John Doe <john@example.com>
Subject: New Contact Form Submission

Name: John Doe
Email: john@example.com
Phone: (555) 123-4567
Subject: Ministry Questions
Message: I'd like to learn more about...
```

---

## 🔒 Spam Protection

The form includes:
- **Honeypot field** - Hidden checkbox that bots will check
- **Email validation** - Ensures valid email format
- **reCAPTCHA** (optional) - Can enable in Web3Forms dashboard

---

## Alternative Options

### Option 2: Formspree
- Similar to Web3Forms
- Free tier: 50 submissions/month
- Paid plans for more volume
- https://formspree.io

### Option 3: EmailJS
- Client-side email service
- 200 emails/month free
- Requires JavaScript setup
- https://www.emailjs.com

### Option 4: Vercel + Backend
- Create serverless function
- More complex but full control
- Requires Node.js knowledge

---

## Testing

### Local Testing
Forms won't work locally without a server. To test:
1. Deploy to Vercel
2. OR use a service like https://httpbin.org/post to see submissions

### Live Testing
After setup and deployment:
1. Go to your contact page
2. Fill out the form
3. Submit
4. Check steven@guidon.faith inbox!

---

## Troubleshooting

### Not receiving emails?
- Check spam folder
- Verify access key is correct
- Confirm email address in Web3Forms dashboard
- Check Web3Forms dashboard for submission logs

### Form not submitting?
- Check browser console for errors
- Ensure all required fields are filled
- Verify form action URL is correct

### Redirect not working?
- Make sure thank-you.html exists
- Check redirect URL is absolute (includes https://)

---

## Need Help?

- Web3Forms Docs: https://docs.web3forms.com
- Web3Forms Support: https://web3forms.com/contact
- Or reach out to your developer! 😊


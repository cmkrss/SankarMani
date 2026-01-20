# Deployment Guide for Netlify

## Option 1: Manual Deployment (Easiest - Recommended)

1. **Create/Login to Netlify Account:**
   - Go to https://app.netlify.com
   - Sign up or log in (free account is sufficient)

2. **Deploy via Drag & Drop:**
   - Once logged in, go to your team/dashboard
   - Drag and drop your entire project folder (`SankarManiWebsite`) onto the Netlify dashboard
   - Netlify will automatically deploy your site and give you a URL

3. **Get Your Site URL:**
   - After deployment, Netlify will provide you with a URL like: `https://your-site-name.netlify.app`
   - You can customize the site name in Site Settings

## Option 2: CLI Deployment

1. **Authenticate with Netlify:**
   ```bash
   netlify login
   ```
   - This will open a browser window for authentication
   - Authorize the CLI access

2. **Deploy to Netlify:**
   ```bash
   netlify deploy --dir . --prod
   ```

3. **Get Your Site URL:**
   - The CLI will display your site URL after deployment

## Important Notes:

- All files are ready for deployment
- The site is static and doesn't require a build process
- Make sure to add your logos before or after deployment:
  - `images/logos/kerala-govt-logo.png`
  - `images/logos/advocate-logo.png`
- Update the phone number in `contact.html` if needed (currently: +91 9567969522)

## After Deployment:

1. Your site will be live at the provided Netlify URL
2. You can customize the domain name in Netlify settings
3. All features will work, including localStorage-based appointment booking

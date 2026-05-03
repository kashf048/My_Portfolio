# Vercel Deployment Guide

This guide provides step-by-step instructions for deploying your Kashf Abbas portfolio to Vercel on the free plan.

## Prerequisites

- GitHub account (free)
- Vercel account (free)
- Project pushed to GitHub repository

## Step 1: Prepare Your Project

Your project is already configured for Vercel deployment with:

✅ `vercel.json` - Vercel configuration file
✅ `.vercelignore` - Files to exclude from deployment
✅ `.env.production` - Production environment variables
✅ Optimized build scripts in `package.json`
✅ TypeScript checks passing
✅ Production build tested and verified

## Step 2: Push to GitHub

### Initialize Git Repository (if not already done)

```bash
cd /home/ubuntu/kashf-portfolio
git init
git add .
git commit -m "Initial commit: Portfolio ready for Vercel deployment"
```

### Create GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Create a new repository named `kashf-portfolio`
3. **Do NOT** initialize with README, .gitignore, or license (we already have these)
4. Click "Create repository"

### Push to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/kashf-portfolio.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

## Step 3: Deploy to Vercel

### Option A: Using Vercel Web Dashboard (Recommended for Free Plan)

1. **Go to Vercel Dashboard**
   - Visit [vercel.com/dashboard](https://vercel.com/dashboard)
   - Sign in with your GitHub account (or create a Vercel account)

2. **Connect GitHub**
   - Click "Add New..." → "Project"
   - Click "Import Git Repository"
   - Authorize Vercel to access your GitHub account
   - Select `kashf-portfolio` repository

3. **Configure Project**
   - **Framework Preset**: Select "Vite" (or leave as auto-detected)
   - **Root Directory**: Leave as default (`.`)
   - **Build Command**: `pnpm run build` (should be auto-detected)
   - **Output Directory**: `dist/public` (should be auto-detected)
   - **Environment Variables**: Leave empty (no secrets needed for free plan)

4. **Deploy**
   - Click "Deploy"
   - Wait for build to complete (usually 1-2 minutes)
   - Your portfolio is now live! 🎉

### Option B: Using Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy from project directory
cd /home/ubuntu/kashf-portfolio
vercel

# For production deployment
vercel --prod
```

## Step 4: Configure Custom Domain (Optional)

### Using a Free Vercel Subdomain

Your portfolio will be available at: `kashf-portfolio.vercel.app`

### Using a Custom Domain

1. **Purchase a domain** (GoDaddy, Namecheap, etc.)

2. **Add domain to Vercel**
   - Go to Vercel Dashboard → Your Project → Settings → Domains
   - Click "Add Domain"
   - Enter your custom domain (e.g., `kashfabbas.com`)

3. **Update DNS Records**
   - Go to your domain registrar
   - Add Vercel's DNS records (Vercel will provide these)
   - Wait for DNS propagation (24-48 hours)

4. **Verify Domain**
   - Vercel will automatically verify once DNS is updated
   - Your portfolio is now accessible at your custom domain

## Step 5: Verify Deployment

After deployment, verify everything is working:

- [ ] Visit your Vercel URL (e.g., `kashf-portfolio.vercel.app`)
- [ ] Check all navigation links work
- [ ] Test theme toggle (dark/light mode)
- [ ] Verify contact form works
- [ ] Test on mobile devices
- [ ] Check all images load correctly
- [ ] Verify animations are smooth

## Continuous Deployment

Your project is configured for automatic deployments:

- **Main Branch**: Every push to `main` automatically deploys to production
- **Preview Deployments**: Pull requests create preview URLs for testing
- **Rollback**: You can rollback to previous deployments from Vercel dashboard

### Making Updates

```bash
# Make changes to your code
# Commit and push to GitHub
git add .
git commit -m "Update portfolio content"
git push origin main

# Vercel automatically deploys within 1-2 minutes
```

## Troubleshooting

### Build Fails

**Issue**: Deployment fails with build error

**Solution**:
1. Check build logs in Vercel dashboard
2. Run `npm run check` locally to verify TypeScript
3. Run `npm run build` locally to test build
4. Check for missing dependencies: `npm list`
5. Ensure all imports are correct

### Page Shows 404

**Issue**: Visiting your site shows 404 error

**Solution**:
1. Verify `vercel.json` has correct rewrites
2. Check that build output is in `dist/public`
3. Clear browser cache (Ctrl+Shift+Delete)
4. Wait a few minutes for deployment to complete

### Styles Not Loading

**Issue**: Page loads but styles are missing

**Solution**:
1. Check CSS file paths in build output
2. Verify Tailwind CSS is properly configured
3. Check browser console for CSS loading errors
4. Clear browser cache and hard refresh (Ctrl+Shift+R)

### Images Not Displaying

**Issue**: Images show broken image icons

**Solution**:
1. Verify image URLs are correct
2. Check that images are accessible
3. Use absolute URLs for external images
4. Check browser console for 404 errors

### Performance Issues

**Issue**: Site loads slowly

**Solution**:
1. Check Vercel Analytics in dashboard
2. Optimize images (use WebP format)
3. Enable caching in `vercel.json`
4. Check bundle size: `npm run build`
5. Reduce JavaScript bundle size

## Monitoring & Analytics

### Vercel Analytics

1. Go to Vercel Dashboard → Your Project → Analytics
2. Monitor:
   - Page load times
   - Core Web Vitals
   - Traffic patterns
   - Error rates

### Setting Up Google Analytics (Optional)

1. Create Google Analytics account
2. Get your tracking ID
3. Add to `vercel.json` environment variables
4. Update components to use tracking

## Environment Variables

For future features that need environment variables:

1. Go to Vercel Dashboard → Your Project → Settings → Environment Variables
2. Add variables for different environments:
   - **Production**: Variables for live site
   - **Preview**: Variables for preview deployments
   - **Development**: Variables for local development

Example:
```
VITE_API_URL=https://api.example.com
VITE_ANALYTICS_ID=your_id
```

## Rollback to Previous Version

If something goes wrong:

1. Go to Vercel Dashboard → Your Project → Deployments
2. Find the previous working deployment
3. Click the three dots → "Promote to Production"
4. Your site is now rolled back to that version

## Updating Your Portfolio

### Regular Updates

```bash
# Update content in your code
# For example, edit client/src/config.ts

# Test locally
npm run dev

# Build and test production build
npm run build
npm run preview

# Push to GitHub
git add .
git commit -m "Update portfolio content"
git push origin main

# Vercel automatically deploys
```

### Adding New Sections

1. Create new component in `client/src/components/`
2. Add to `client/src/pages/Home.tsx`
3. Update navigation if needed
4. Test locally
5. Push to GitHub

### Updating Styles

1. Edit `client/src/index.css` for global styles
2. Edit component files for component-specific styles
3. Test locally with `npm run dev`
4. Push to GitHub

## Free Plan Limitations

Vercel's free plan includes:

✅ **Unlimited deployments** - Deploy as often as you want
✅ **Automatic HTTPS** - All sites are secure
✅ **Global CDN** - Fast content delivery worldwide
✅ **Preview deployments** - Test before going live
✅ **Serverless functions** - Up to 12 per project (not needed for static site)
✅ **Analytics** - Basic analytics included
✅ **Custom domains** - Connect your own domain
✅ **Git integration** - Auto-deploy on push

❌ **Limitations**:
- Function execution time: 10 seconds max
- Function memory: 128 MB
- Build time: 45 minutes max
- Bandwidth: Unlimited but fair use policy applies

For this portfolio (static site), all free plan features are more than sufficient.

## Support & Resources

- **Vercel Docs**: https://vercel.com/docs
- **Vite Docs**: https://vitejs.dev
- **React Docs**: https://react.dev
- **Tailwind CSS**: https://tailwindcss.com

## Next Steps

After deployment:

1. **Share your portfolio** - Send the link to friends, employers, and colleagues
2. **Monitor performance** - Check Vercel analytics regularly
3. **Keep content fresh** - Update projects and skills regularly
4. **Collect feedback** - Use contact form to get feedback
5. **Iterate and improve** - Make updates based on feedback

## Deployment Checklist

Before pushing to production:

- [ ] All TypeScript checks pass (`npm run check`)
- [ ] Build succeeds locally (`npm run build`)
- [ ] Preview build works (`npm run preview`)
- [ ] All links work correctly
- [ ] Theme toggle works
- [ ] Contact form works
- [ ] Mobile responsive design verified
- [ ] Images load correctly
- [ ] Animations are smooth
- [ ] No console errors
- [ ] SEO meta tags are correct
- [ ] Social media links are correct

## Troubleshooting Checklist

If deployment fails:

- [ ] Check Vercel build logs
- [ ] Run `npm run check` locally
- [ ] Run `npm run build` locally
- [ ] Check for TypeScript errors
- [ ] Verify all dependencies are installed
- [ ] Check `vercel.json` configuration
- [ ] Verify GitHub repository is public
- [ ] Check branch is set to `main`
- [ ] Clear Vercel cache and rebuild
- [ ] Contact Vercel support if issue persists

---

**Your portfolio is ready for production deployment!** 🚀

For questions or issues, refer to the Vercel documentation or contact Vercel support.

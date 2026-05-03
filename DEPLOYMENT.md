# Deployment Guide

## Pre-Deployment Checklist

Before deploying your portfolio, ensure all of the following are complete:

### Code Quality
- [ ] Run `pnpm run check` - all TypeScript checks pass
- [ ] Run `pnpm run format` - code is properly formatted
- [ ] No console errors or warnings in development
- [ ] All components render without errors

### Content
- [ ] Update personal information in `client/src/config.ts`
- [ ] Update projects with real descriptions and links
- [ ] Update skills with your actual expertise
- [ ] Update experience/timeline with your journey
- [ ] Update social media links
- [ ] Verify all email addresses and contact info

### Testing
- [ ] Test all navigation links
- [ ] Test theme toggle (dark/light mode)
- [ ] Test contact form submission
- [ ] Test on mobile devices
- [ ] Test on different browsers
- [ ] Verify all animations are smooth
- [ ] Check for broken images or links

### Performance
- [ ] Build project: `pnpm run build`
- [ ] Test production build: `pnpm run preview`
- [ ] Check bundle size
- [ ] Verify images are optimized
- [ ] Check Lighthouse scores

## Deployment Options

### Option 1: Deploy on Manus (Recommended)

Manus provides built-in hosting with custom domain support. This is the easiest option.

**Steps:**
1. Create a checkpoint in the Manus UI
2. Click the "Publish" button
3. Choose your domain settings
4. Your portfolio is live!

**Benefits:**
- Zero configuration
- Automatic HTTPS
- Custom domain support
- Built-in analytics
- Easy rollback

### Option 2: Deploy on Vercel

Vercel is a popular platform for deploying React applications.

**Steps:**

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/kashf-portfolio.git
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect it's a Vite project
   - Click "Deploy"

3. **Configure Domain**
   - Go to Project Settings → Domains
   - Add your custom domain
   - Follow DNS configuration instructions

### Option 3: Deploy on Netlify

Netlify is another excellent option for static sites.

**Steps:**

1. **Build the project**
   ```bash
   pnpm run build
   ```

2. **Deploy via Netlify CLI**
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod --dir=dist
   ```

   Or drag and drop the `dist` folder to Netlify's web interface.

3. **Configure Domain**
   - Go to Site Settings → Domain Management
   - Add your custom domain
   - Update DNS records

### Option 4: Deploy on GitHub Pages

Free hosting directly from GitHub.

**Steps:**

1. **Update vite.config.ts**
   ```typescript
   export default defineConfig({
     base: '/kashf-portfolio/', // Replace with your repo name
     // ... rest of config
   })
   ```

2. **Build and deploy**
   ```bash
   pnpm run build
   git add dist
   git commit -m "Build for deployment"
   git push origin main
   ```

3. **Enable GitHub Pages**
   - Go to Settings → Pages
   - Select "Deploy from a branch"
   - Choose `main` branch and `/root` folder
   - Save

### Option 5: Deploy on AWS S3 + CloudFront

For advanced users who want more control.

**Steps:**

1. **Create S3 bucket**
   ```bash
   aws s3 mb s3://kashf-portfolio-bucket
   ```

2. **Build and upload**
   ```bash
   pnpm run build
   aws s3 sync dist/ s3://kashf-portfolio-bucket --delete
   ```

3. **Create CloudFront distribution**
   - Go to CloudFront console
   - Create distribution
   - Set S3 bucket as origin
   - Configure domain and SSL

4. **Update DNS**
   - Point your domain to CloudFront distribution

## Environment Variables

If you add any environment variables, create a `.env.production` file:

```env
VITE_API_URL=https://api.example.com
VITE_ANALYTICS_ID=your_analytics_id
```

## Custom Domain Setup

### For any hosting platform:

1. **Purchase a domain** (GoDaddy, Namecheap, etc.)
2. **Get DNS records** from your hosting provider
3. **Update DNS settings** in your domain registrar
4. **Wait for propagation** (can take 24-48 hours)
5. **Test your domain** - visit your new URL

### Common DNS Records:

```
Type: A
Name: @
Value: [Your hosting provider's IP]

Type: CNAME
Name: www
Value: [Your hosting provider's domain]
```

## Post-Deployment

### Verify Deployment
- [ ] Visit your live URL
- [ ] Test all functionality
- [ ] Check mobile responsiveness
- [ ] Verify all images load
- [ ] Test contact form
- [ ] Check theme toggle

### Analytics Setup
- [ ] Set up Google Analytics
- [ ] Configure tracking code
- [ ] Monitor traffic
- [ ] Track user interactions

### Monitoring
- [ ] Set up error tracking (Sentry, Rollbar)
- [ ] Monitor performance metrics
- [ ] Check uptime monitoring
- [ ] Set up alerts for issues

### SEO Optimization
- [ ] Verify sitemap.xml
- [ ] Submit to Google Search Console
- [ ] Submit to Bing Webmaster Tools
- [ ] Add meta tags for social sharing
- [ ] Verify Open Graph tags

## Continuous Deployment

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Install pnpm
        uses: pnpm/action-setup@v2
        with:
          version: 10
      
      - name: Install dependencies
        run: pnpm install
      
      - name: Type check
        run: pnpm run check
      
      - name: Build
        run: pnpm run build
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

## Troubleshooting

### Issue: Build fails
**Solution:** 
- Check for TypeScript errors: `pnpm run check`
- Clear node_modules: `rm -rf node_modules && pnpm install`
- Check for missing dependencies

### Issue: Styles not loading
**Solution:**
- Ensure Tailwind CSS is properly configured
- Check for CSS import errors
- Clear build cache: `rm -rf dist`

### Issue: Images not displaying
**Solution:**
- Verify image URLs are correct
- Check image paths in components
- Ensure images are optimized

### Issue: Slow performance
**Solution:**
- Optimize images
- Check bundle size: `pnpm run build`
- Enable gzip compression
- Use CDN for static assets

### Issue: Form not working
**Solution:**
- Check form validation logic
- Verify API endpoint (if connected to backend)
- Check browser console for errors
- Test in different browser

## Rollback

If something goes wrong after deployment:

### Manus
- Click "Version History" in Management UI
- Select previous version
- Click "Rollback"

### Vercel
- Go to Deployments
- Find previous successful deployment
- Click "Promote to Production"

### Netlify
- Go to Deploys
- Click previous deployment
- Click "Publish deploy"

## Performance Tips

1. **Image Optimization**
   - Use WebP format
   - Compress images
   - Lazy load images below fold

2. **Code Splitting**
   - Vite automatically code-splits
   - Monitor bundle size
   - Remove unused dependencies

3. **Caching**
   - Enable browser caching
   - Use service workers
   - Cache static assets

4. **CDN**
   - Use CDN for static assets
   - Reduce latency
   - Improve load times

## Security

- [ ] Enable HTTPS (automatic on most platforms)
- [ ] Set security headers
- [ ] Validate form inputs
- [ ] Sanitize user input
- [ ] Keep dependencies updated
- [ ] Regular security audits

## Maintenance

- [ ] Update dependencies regularly: `pnpm update`
- [ ] Monitor for security vulnerabilities
- [ ] Keep content fresh
- [ ] Monitor analytics
- [ ] Respond to user feedback
- [ ] Regular backups

## Support

For issues or questions:
- Check the README.md
- Review TESTING.md for troubleshooting
- Check deployment platform documentation
- Contact support for your hosting provider

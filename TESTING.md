# Testing Guide

## Manual Testing Checklist

### 1. Navigation & Header
- [ ] Navigation header appears at top
- [ ] Navigation is sticky when scrolling
- [ ] Theme toggle button works (switches between dark/light)
- [ ] Theme preference persists on page reload
- [ ] Mobile menu opens/closes on hamburger click
- [ ] Navigation links scroll to correct sections
- [ ] Navigation links work on mobile

### 2. Hero Section
- [ ] Hero section displays full screen
- [ ] Typing effect animates through roles
- [ ] Gradient text displays correctly
- [ ] Floating elements animate smoothly
- [ ] "View Projects" button scrolls to projects
- [ ] "Contact Me" button scrolls to contact
- [ ] Scroll indicator appears at bottom
- [ ] Background particles animate

### 3. About Section
- [ ] About section has proper ID (#about)
- [ ] Two-column layout on desktop
- [ ] Single column on mobile
- [ ] Stats display correctly
- [ ] Animated gradient card is visible
- [ ] Fade-in animation triggers on scroll

### 4. Skills Section
- [ ] Skills section has proper ID (#skills)
- [ ] 6 skill categories display
- [ ] Hover effects work on skill cards
- [ ] Glow effect appears on hover
- [ ] Staggered animations work
- [ ] Responsive grid layout (1 col mobile, 2 col tablet, 3 col desktop)

### 5. Projects Section
- [ ] Projects section has proper ID (#projects)
- [ ] 6 projects display with images
- [ ] Hover effects scale and glow
- [ ] Tech stack tags visible
- [ ] "Demo" and "GitHub" buttons present
- [ ] Images load correctly
- [ ] Responsive grid (1 col mobile, 2 col tablet, 3 col desktop)

### 6. Experience Section
- [ ] Experience section has proper ID (#experience)
- [ ] Timeline displays vertically
- [ ] 4 timeline items visible
- [ ] Timeline dots animate on scroll
- [ ] Hover effects work on cards
- [ ] Responsive layout on mobile

### 7. Contact Section
- [ ] Contact section has proper ID (#contact)
- [ ] Quick contact cards (Email, GitHub, LinkedIn)
- [ ] Contact form displays
- [ ] Form validation works (empty fields)
- [ ] Form validation works (invalid email)
- [ ] Form submission shows success message
- [ ] Form clears after submission
- [ ] Social links open in new tabs

### 8. Footer
- [ ] Footer displays at bottom
- [ ] Copyright year is correct
- [ ] Social links present
- [ ] Footer styling matches theme

### 9. Scroll-to-Top Button
- [ ] Button appears when scrolled down 300px
- [ ] Button disappears at top of page
- [ ] Clicking button scrolls to top smoothly
- [ ] Button is visible on mobile

### 10. Scroll Progress Bar
- [ ] Progress bar visible at top
- [ ] Progress increases as page scrolls
- [ ] Progress bar is gradient (purple → blue → cyan)

### 11. Theme Toggle
- [ ] Dark mode displays correct colors
- [ ] Light mode displays correct colors
- [ ] All text is readable in both modes
- [ ] Images have proper contrast in both modes
- [ ] Theme persists after page reload
- [ ] Theme toggle button is always visible

### 12. Animations
- [ ] Preloader shows on initial load
- [ ] Preloader disappears after 2 seconds
- [ ] Fade-in animations work on scroll
- [ ] Hover animations are smooth
- [ ] No animation jank or stuttering
- [ ] Animations respect reduced-motion preference

### 13. Responsive Design
- [ ] Mobile (320px) - All sections stack vertically
- [ ] Tablet (768px) - 2-column layouts work
- [ ] Desktop (1024px+) - 3-column layouts work
- [ ] Navigation adapts to screen size
- [ ] Text is readable at all sizes
- [ ] Images scale properly
- [ ] No horizontal scrolling

### 14. Performance
- [ ] Page loads quickly
- [ ] No console errors
- [ ] No console warnings
- [ ] Animations are smooth (60fps)
- [ ] Images are optimized
- [ ] No memory leaks

### 15. Accessibility
- [ ] Can navigate with keyboard (Tab key)
- [ ] Focus indicators visible on all interactive elements
- [ ] Form inputs have labels
- [ ] Images have alt text
- [ ] Color contrast is sufficient
- [ ] Screen reader friendly

### 16. Browser Compatibility
- [ ] Works in Chrome
- [ ] Works in Firefox
- [ ] Works in Safari
- [ ] Works in Edge
- [ ] Works on iOS Safari
- [ ] Works on Chrome Mobile

## Automated Testing Commands

```bash
# Type check
pnpm run check

# Build check
pnpm run build

# Format check
pnpm run format
```

## Common Issues & Solutions

### Issue: Theme not persisting
**Solution**: Check localStorage in browser DevTools. Ensure ThemeProvider has `switchable` prop set to true.

### Issue: Images not loading
**Solution**: Check image URLs in Projects.tsx. Ensure URLs are valid and accessible.

### Issue: Animations stuttering
**Solution**: Check browser performance. Disable browser extensions. Check for console errors.

### Issue: Mobile menu not closing
**Solution**: Ensure onClick handlers are properly bound. Check z-index conflicts.

### Issue: Form not submitting
**Solution**: Check form validation. Ensure all required fields are filled. Check console for errors.

## Performance Optimization Tips

1. **Image Optimization**
   - Use WebP format where possible
   - Lazy load images below the fold
   - Optimize image sizes

2. **Bundle Size**
   - Check bundle size with `pnpm run build`
   - Remove unused dependencies
   - Tree-shake unused code

3. **Animation Performance**
   - Use `will-change` CSS property
   - Reduce animation duration if needed
   - Use `transform` and `opacity` for animations

4. **Caching**
   - Enable browser caching
   - Use service workers for offline support
   - Cache static assets

## Deployment Testing

Before deploying:

1. [ ] Run `pnpm run check` - no errors
2. [ ] Run `pnpm run build` - builds successfully
3. [ ] Test production build locally with `pnpm run preview`
4. [ ] Test all features in production build
5. [ ] Test on multiple devices and browsers
6. [ ] Check performance metrics
7. [ ] Verify analytics tracking
8. [ ] Test form submission (if backend connected)

## Continuous Integration

For CI/CD pipelines:

```yaml
# Example GitHub Actions workflow
- name: Type Check
  run: pnpm run check

- name: Build
  run: pnpm run build

- name: Format Check
  run: pnpm run format
```

## Monitoring

After deployment:

1. Monitor error logs
2. Check analytics for traffic patterns
3. Monitor performance metrics
4. Check for broken links
5. Monitor form submissions
6. Check for console errors in production

# Kashf Abbas - Developer Portfolio

A premium, modern, animated developer portfolio built with React, Tailwind CSS, and Framer Motion. Showcasing full-stack development and AI/ML expertise with a dark futuristic theme, glassmorphism effects, and smooth animations.

## 🎯 Features

### ✨ Design & UI
- **Dark Futuristic Theme** with glassmorphism effects
- **Premium Animations** using Framer Motion throughout
- **Gradient Text & Glow Effects** for visual appeal
- **Responsive Design** - Mobile-first approach with full responsiveness
- **Smooth Scrolling** with scroll progress indicator
- **Custom Scrollbar** styled to match theme

### 🎨 Components & Sections

1. **Navigation Header**
   - Sticky header with glassmorphism
   - Smooth scroll navigation to sections
   - Mobile hamburger menu
   - Theme toggle (Dark/Light mode)

2. **Hero Section**
   - Animated typing effect for roles
   - Gradient mesh background with animated particles
   - Call-to-action buttons
   - Floating animated elements

3. **About Section**
   - Two-column layout (text + visual)
   - Professional introduction
   - Stats showcase
   - Animated gradient card

4. **Skills Section**
   - 6 skill categories (Frontend, Backend, Database, AI/ML, Core, Tools)
   - Interactive hover effects with glow borders
   - Staggered animations
   - Responsive grid layout

5. **Projects Section**
   - 6 featured projects with images
   - Hover scale and glow effects
   - Tech stack tags
   - Live demo and GitHub links
   - Smooth reveal animations

6. **Experience/Timeline**
   - Vertical timeline with 4 phases
   - Animated timeline dots
   - Hover effects on cards
   - Responsive layout

7. **Contact Section**
   - Quick contact links (Email, GitHub, LinkedIn)
   - Full contact form with validation
   - Contact information cards
   - Social media links

8. **Footer**
   - Minimal design with copyright
   - Quick links
   - Social media references

### 🌙 Dark/Light Mode
- **Theme Toggle** in navigation header
- **Persistent Storage** - Theme preference saved to localStorage
- **Smooth Transitions** between themes
- **Full Color System** supporting both dark and light modes

### 🎬 Animations
- **Framer Motion** for all animations
- **Scroll-based Reveals** using react-intersection-observer
- **Hover Effects** on buttons, cards, and links
- **Staggered Animations** for sequential element reveals
- **Page Transitions** for smooth navigation
- **Preloader** with animated spinner

### 🎯 Additional Features
- **Scroll Progress Bar** at the top
- **Scroll-to-Top Button** appears when scrolled down
- **Form Validation** in contact form
- **Toast Notifications** for user feedback
- **SEO Optimized** with proper meta tags
- **Accessibility** with proper ARIA labels

## 🛠️ Tech Stack

- **Frontend Framework**: React 19 with TypeScript
- **Styling**: Tailwind CSS 4 with custom theme
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Notifications**: Sonner
- **Intersection Observer**: react-intersection-observer
- **Build Tool**: Vite
- **Package Manager**: pnpm

## 📁 Project Structure

```
client/
├── src/
│   ├── components/
│   │   ├── Navigation.tsx          # Header with theme toggle
│   │   ├── Hero.tsx                # Hero section with typing effect
│   │   ├── About.tsx               # About section
│   │   ├── Skills.tsx              # Skills section
│   │   ├── Projects.tsx            # Projects section
│   │   ├── Experience.tsx          # Timeline section
│   │   ├── Contact.tsx             # Contact section
│   │   ├── ContactForm.tsx         # Contact form component
│   │   ├── Footer.tsx              # Footer
│   │   ├── Preloader.tsx           # Loading animation
│   │   ├── ScrollToTop.tsx         # Scroll to top button
│   │   ├── ErrorBoundary.tsx       # Error handling
│   │   └── ui/                     # shadcn/ui components
│   ├── pages/
│   │   ├── Home.tsx                # Main page
│   │   └── NotFound.tsx            # 404 page
│   ├── contexts/
│   │   └── ThemeContext.tsx        # Theme provider
│   ├── hooks/
│   │   ├── useMouseGlow.ts         # Mouse glow effect
│   │   ├── useComposition.ts       # Composition hook
│   │   ├── useMobile.tsx           # Mobile detection
│   │   └── usePersistFn.ts         # Persist function
│   ├── lib/
│   │   ├── animations.ts           # Animation variants
│   │   └── utils.ts                # Utility functions
│   ├── App.tsx                     # Main app component
│   ├── main.tsx                    # Entry point
│   ├── index.css                   # Global styles
│   └── const.ts                    # Constants
├── index.html                      # HTML template
└── public/                         # Static assets
```

## 🚀 Getting Started

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm run dev

# Build for production
pnpm run build

# Type check
pnpm run check

# Format code
pnpm run format
```

### Development

The dev server runs on `http://localhost:3000` with hot module replacement (HMR) enabled.

### Building

```bash
# Build the project
pnpm run build

# Preview production build
pnpm run preview
```

## 🎨 Customization

### Theme Colors

Edit `/client/src/index.css` to customize the color scheme:

```css
:root {
  --primary: oklch(0.6 0.25 280);
  --accent: oklch(0.6 0.25 280);
  --background: oklch(0.08 0.01 280);
  --foreground: oklch(0.92 0.01 280);
  /* ... more colors */
}
```

### Typography

Fonts are imported from Google Fonts in `index.html`:
- **Display**: Geist (bold headings)
- **Body**: Inter (regular text)

### Animations

Animation variants are defined in `/client/src/lib/animations.ts`. Customize timing and easing there.

## 📝 Content Updates

### Update Skills
Edit the `skillCategories` array in `/client/src/components/Skills.tsx`

### Update Projects
Edit the `projects` array in `/client/src/components/Projects.tsx`

### Update Timeline
Edit the `timeline` array in `/client/src/components/Experience.tsx`

### Update Contact Info
Edit contact details in `/client/src/components/Contact.tsx` and `/client/src/components/ContactForm.tsx`

## 🌐 Deployment

The portfolio is ready for deployment on any static hosting platform:

- **Manus** (built-in hosting)
- **Vercel**
- **Netlify**
- **GitHub Pages**
- **AWS S3 + CloudFront**

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus indicators on all interactive elements
- Color contrast ratios meet WCAG standards

## 📄 License

MIT License - Feel free to use this portfolio as a template for your own projects.

## 🤝 Contributing

Suggestions and improvements are welcome! Feel free to fork and submit pull requests.

## 📧 Contact

For inquiries or collaboration opportunities:
- **Email**: kashfabbas048@gmail.com
- **GitHub**: https://github.com/kashf048
- **LinkedIn**: https://linkedin.com/in/kashf048

---

**Built with ✨ using React, Tailwind CSS, and Framer Motion**

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "./contexts/ThemeContext";
import { useEffect, useState } from "react";
import Home from "./pages/Home";
import ErrorBoundary from "./components/ErrorBoundary";
import Navigation from "./components/Navigation";
import ScrollToTop from "./components/ScrollToTop";

/**
 * DESIGN SYSTEM: Dark Futuristic Portfolio
 * - Background: #0a0a0a (oklch(0.08 0.01 280))
 * - Accent: Purple → Blue → Cyan gradient
 * - Typography: Geist (display) + Inter (body)
 * - Style: Glassmorphism, glow effects, smooth animations
 */

function ScrollProgressBar() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollProgress(scrollPercent);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 h-1 bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 z-50 transition-all duration-300"
      style={{ width: `${scrollProgress}%` }}
    />
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark" switchable>
        <TooltipProvider>
          <Toaster />
          <ScrollProgressBar />
          <Navigation />
          <Home />
          <ScrollToTop />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;

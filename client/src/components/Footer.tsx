import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-accent/20 bg-background/50 backdrop-blur-md">
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between gap-8"
        >
          {/* Left side */}
          <div className="text-center md:text-left">
            <h3
              className="text-2xl font-bold gradient-text mb-2"
              style={{ fontFamily: "Geist" }}
            >
              Kashf Abbas
            </h3>
            <p className="text-foreground/60 text-sm">
              Full Stack & AI Developer
            </p>
          </div>

          {/* Center - Copyright */}
          <div className="text-center">
            <p className="text-foreground/60 text-sm">
              © {currentYear} Kashf Abbas. All rights reserved.
            </p>
          </div>

          {/* Right side - Quick links */}
          <div className="flex gap-6">
            {[
              { label: "GitHub", href: "https://github.com/kashf048" },
              { label: "LinkedIn", href: "https://linkedin.com/in/kashf048" },
              { label: "Email", href: "mailto:kashfabbas048@gmail.com" },
            ].map((link, index) => (
              <motion.a
                key={index}
                href={link.href}
                target={link.href.startsWith("mailto") ? undefined : "_blank"}
                rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                className="text-foreground/60 hover:text-accent transition-colors text-sm font-medium"
                whileHover={{ y: -2 }}
              >
                {link.label}
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Divider */}
        <motion.div
          className="w-full h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent my-8"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        />

        {/* Bottom text */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-foreground/40 text-xs">
            Designed & Built with <span className="text-accent">✨</span> using Next.js, React, Tailwind CSS & Framer Motion
          </p>
        </motion.div>
      </div>
    </footer>
  );
}

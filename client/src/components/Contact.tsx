import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Mail, Github, Linkedin, ExternalLink } from "lucide-react";
import ContactForm from "./ContactForm";

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "kashfabbas048@gmail.com",
    href: "mailto:kashfabbas048@gmail.com",
    color: "from-red-500 to-pink-500",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/kashf048",
    href: "https://github.com/kashf048",
    color: "from-gray-500 to-slate-500",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/kashf048",
    href: "https://linkedin.com/in/kashf048",
    color: "from-blue-500 to-cyan-500",
  },
];

export default function Contact() {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="relative py-20 lg:py-32 overflow-hidden"
    >
      {/* Background accents */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2
            className="text-4xl lg:text-5xl font-bold gradient-text mb-4"
            style={{ fontFamily: "Geist" }}
          >
            Let's Connect
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            I'm always interested in hearing about new projects and opportunities. Feel free to reach out!
          </p>
        </motion.div>

        {/* Quick Contact Links */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
        >
          {contactLinks.map((link, index) => {
            const Icon = link.icon;
            return (
              <motion.a
                key={index}
                href={link.href}
                target={link.href.startsWith("mailto") ? undefined : "_blank"}
                rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="group relative"
              >
                {/* Glow effect */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-r ${link.color} rounded-xl opacity-0 blur-xl transition-opacity duration-300 -z-10`}
                  whileHover={{ opacity: 0.3 }}
                />

                {/* Card */}
                <div className="glass rounded-xl p-6 border border-accent/20 backdrop-blur-md transition-all duration-300 hover:border-accent/60">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${link.color} p-3 mb-4 flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    {link.label}
                  </h3>
                  <p className="text-foreground/70 text-sm break-all">
                    {link.value}
                  </p>
                  <div className="flex items-center gap-2 mt-4 text-accent text-sm font-semibold">
                    Get in touch
                    <ExternalLink size={14} />
                  </div>
                </div>
              </motion.a>
            );
          })}
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <ContactForm />
        </motion.div>
      </div>
    </section>
  );
}

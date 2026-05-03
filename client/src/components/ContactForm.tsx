import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "./ui/button";
import { Mail, Phone, MapPin } from "lucide-react";
import { toast } from "sonner";

/**
 * DESIGN: Contact Form
 * - Glassmorphism style with glow effects
 * - Form validation
 * - Success/error notifications
 * - Responsive layout
 */

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      toast.error("Please fill in all fields");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate form submission
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // In production, you would send this to your backend
      console.log("Form submitted:", formData);

      toast.success("Message sent successfully! I'll get back to you soon.");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      toast.error("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="grid grid-cols-1 lg:grid-cols-2 gap-12"
    >
      {/* Contact Info */}
      <motion.div variants={itemVariants} className="space-y-8">
        <div>
          <h3 className="text-2xl font-bold text-foreground mb-4">
            Get in Touch
          </h3>
          <p className="text-foreground/70 leading-relaxed">
            Have a project in mind or want to collaborate? I'd love to hear from you. Drop me a message and I'll respond as soon as possible.
          </p>
        </div>

        {/* Contact Details */}
        <div className="space-y-6">
          <motion.div
            whileHover={{ x: 5 }}
            className="flex gap-4 items-start"
          >
            <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
              <Mail className="text-accent" size={20} />
            </div>
            <div>
              <p className="text-foreground font-semibold">Email</p>
              <a
                href="mailto:kashfabbas048@gmail.com"
                className="text-foreground/70 hover:text-accent transition-colors"
              >
                kashfabbas048@gmail.com
              </a>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ x: 5 }}
            className="flex gap-4 items-start"
          >
            <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
              <Phone className="text-accent" size={20} />
            </div>
            <div>
              <p className="text-foreground font-semibold">Phone</p>
              <p className="text-foreground/70">Available on request</p>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ x: 5 }}
            className="flex gap-4 items-start"
          >
            <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
              <MapPin className="text-accent" size={20} />
            </div>
            <div>
              <p className="text-foreground font-semibold">Location</p>
              <p className="text-foreground/70">Open to remote opportunities</p>
            </div>
          </motion.div>
        </div>

        {/* Social Links */}
        <div>
          <p className="text-foreground font-semibold mb-4">Follow Me</p>
          <div className="flex gap-4">
            {[
              { label: "GitHub", href: "https://github.com/kashf048" },
              { label: "LinkedIn", href: "https://linkedin.com/in/kashf048" },
              { label: "Twitter", href: "#" },
            ].map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg bg-accent/10 text-accent hover:bg-accent/20 transition-colors text-sm font-medium"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {link.label}
              </motion.a>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Contact Form */}
      <motion.div variants={itemVariants}>
        <form
          onSubmit={handleSubmit}
          className="glass rounded-xl p-8 border border-accent/20 space-y-6"
        >
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              className="w-full px-4 py-3 rounded-lg bg-background border border-accent/20 text-foreground placeholder-foreground/40 focus:outline-none focus:border-accent/60 transition-colors"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your@email.com"
              className="w-full px-4 py-3 rounded-lg bg-background border border-accent/20 text-foreground placeholder-foreground/40 focus:outline-none focus:border-accent/60 transition-colors"
            />
          </div>

          {/* Subject */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Subject
            </label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="What's this about?"
              className="w-full px-4 py-3 rounded-lg bg-background border border-accent/20 text-foreground placeholder-foreground/40 focus:outline-none focus:border-accent/60 transition-colors"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Message
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your message here..."
              rows={5}
              className="w-full px-4 py-3 rounded-lg bg-background border border-accent/20 text-foreground placeholder-foreground/40 focus:outline-none focus:border-accent/60 transition-colors resize-none"
            />
          </div>

          {/* Submit Button */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold rounded-lg shadow-lg shadow-purple-500/30 transition-all duration-300 disabled:opacity-50"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </Button>
          </motion.div>
        </form>
      </motion.div>
    </motion.div>
  );
}

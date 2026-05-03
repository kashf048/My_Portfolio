import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useState } from "react";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "Full-featured e-commerce platform with real-time inventory management, payment processing, and admin dashboard.",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=500&h=300&fit=crop",
    demo: "#",
    github: "https://github.com/kashf048",
  },
  {
    id: 2,
    title: "Chat Application",
    description: "Real-time chat application with WebSocket integration, user authentication, and message history.",
    tags: ["React", "Node.js", "Socket.io", "PostgreSQL"],
    image: "https://images.unsplash.com/photo-1611532736579-6b16e2b50449?w=500&h=300&fit=crop",
    demo: "#",
    github: "https://github.com/kashf048",
  },
  {
    id: 3,
    title: "AI Personal Life Manager",
    description: "AI-powered personal assistant that helps manage tasks, schedules, and provides intelligent recommendations.",
    tags: ["FastAPI", "React", "TensorFlow", "LangGraph"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop",
    demo: "#",
    github: "https://github.com/kashf048",
  },
  {
    id: 4,
    title: "Real-Time Emotion Detection",
    description: "Computer vision project using CNN to detect and classify emotions from facial expressions in real-time.",
    tags: ["Python", "TensorFlow", "OpenCV", "Deep Learning"],
    image: "https://images.unsplash.com/photo-1620712014215-c8ee92cf4519?w=500&h=300&fit=crop",
    demo: "#",
    github: "https://github.com/kashf048",
  },
  {
    id: 5,
    title: "Fake News Detector",
    description: "Machine learning model to identify and classify fake news using NLP and ensemble learning techniques.",
    tags: ["Python", "NLP", "Scikit-learn", "FastAPI"],
    image: "https://images.unsplash.com/photo-1585776245865-b0ac8dd3c5d9?w=500&h=300&fit=crop",
    demo: "#",
    github: "https://github.com/kashf048",
  },
  {
    id: 6,
    title: "Freelancer Toolkit",
    description: "Comprehensive platform for freelancers to manage projects, clients, invoices, and track time efficiently.",
    tags: ["Next.js", "Node.js", "PostgreSQL", "Tailwind"],
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop",
    demo: "#",
    github: "https://github.com/kashf048",
  },
];

export default function Projects() {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section
      id="projects"
      ref={ref}
      className="relative py-20 lg:py-32 overflow-hidden"
    >
      {/* Background accents */}
      <div className="absolute -top-40 left-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl -z-10" />
      <div className="absolute -bottom-40 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl -z-10" />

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
            Featured Projects
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            A selection of my most impactful work spanning full-stack development and AI/ML
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              className="group relative"
            >
              {/* Glow effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 rounded-xl opacity-0 blur-xl transition-opacity duration-300 -z-10"
                animate={{
                  opacity: hoveredProject === project.id ? 0.3 : 0,
                }}
              />

              {/* Card */}
              <motion.div
                className="relative glass rounded-xl overflow-hidden border border-accent/20 h-full flex flex-col transition-all duration-300"
                animate={{
                  y: hoveredProject === project.id ? -8 : 0,
                  borderColor: hoveredProject === project.id ? "rgb(168, 85, 247)" : "rgba(168, 85, 247, 0.2)",
                }}
              >
                {/* Image Container */}
                <div className="relative h-48 overflow-hidden bg-gradient-to-br from-purple-500/20 to-blue-500/20">
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    animate={{
                      scale: hoveredProject === project.id ? 1.1 : 1,
                    }}
                    transition={{ duration: 0.3 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {project.title}
                  </h3>
                  <p className="text-foreground/70 text-sm mb-4 flex-grow">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 text-xs font-medium bg-accent/10 text-accent rounded-full border border-accent/30"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3 pt-4 border-t border-accent/20">
                    <motion.a
                      href={project.demo}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-accent/10 hover:bg-accent/20 text-accent rounded-lg transition-colors text-sm font-medium"
                    >
                      <ExternalLink size={16} />
                      Demo
                    </motion.a>
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-accent/30 hover:border-accent/60 text-accent rounded-lg transition-colors text-sm font-medium"
                    >
                      <Github size={16} />
                      GitHub
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

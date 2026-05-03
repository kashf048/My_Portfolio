import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function About() {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-20 lg:py-32 overflow-hidden"
    >
      {/* Background accent */}
      <div className="absolute -top-40 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          {/* Text Content */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h2
              className="text-4xl lg:text-5xl font-bold gradient-text"
              style={{ fontFamily: "Geist" }}
            >
              About Me
            </h2>

            <p className="text-lg text-foreground/80 leading-relaxed font-light">
              I'm a passionate full-stack developer and AI enthusiast with a deep interest in solving complex problems through elegant code and innovative thinking. My journey spans from building scalable web applications to exploring the frontiers of machine learning and artificial intelligence.
            </p>

            <p className="text-lg text-foreground/80 leading-relaxed font-light">
              With expertise in modern web technologies and a strong foundation in data science, I bridge the gap between frontend excellence and backend robustness. I believe in writing clean, maintainable code and creating user experiences that delight.
            </p>

            <p className="text-lg text-foreground/80 leading-relaxed font-light">
              When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or working on AI-driven solutions that make a real-world impact.
            </p>

            {/* Stats */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-6 pt-8 border-t border-accent/20"
            >
              <div>
                <p className="text-3xl font-bold gradient-text">50+</p>
                <p className="text-sm text-foreground/60 mt-2">Projects Built</p>
              </div>
              <div>
                <p className="text-3xl font-bold gradient-text">100%</p>
                <p className="text-sm text-foreground/60 mt-2">Dedication</p>
              </div>
              <div>
                <p className="text-3xl font-bold gradient-text">∞</p>
                <p className="text-sm text-foreground/60 mt-2">Learning</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Visual Element */}
          <motion.div
            variants={itemVariants}
            className="relative h-96 lg:h-full"
          >
            {/* Animated gradient card */}
            <motion.div
              animate={{
                y: [0, -20, 0],
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute inset-0 bg-gradient-to-br from-purple-500/20 via-blue-500/20 to-cyan-500/10 rounded-2xl border border-accent/30 glass p-8 overflow-hidden"
            >
              {/* Animated elements inside */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -top-20 -right-20 w-40 h-40 border border-accent/20 rounded-full"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute -bottom-20 -left-20 w-40 h-40 border border-accent/20 rounded-full"
              />

              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <p className="text-sm text-accent font-semibold tracking-widest">
                    TECH STACK
                  </p>
                  <p className="text-foreground/70 text-sm leading-relaxed">
                    React • Next.js • Node.js • FastAPI • TensorFlow • PyTorch • MongoDB • PostgreSQL
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="text-sm text-accent font-semibold tracking-widest">
                    EXPERTISE
                  </p>
                  <p className="text-foreground/70 text-sm leading-relaxed">
                    Full Stack Development • Machine Learning • System Design • Real-time Applications
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

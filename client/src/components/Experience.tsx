import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const timeline = [
  {
    phase: "Learning Phase",
    year: "2020-2021",
    description: "Started my journey with web development fundamentals, mastering HTML, CSS, and JavaScript. Built first projects and learned the importance of clean code.",
    icon: "📚",
  },
  {
    phase: "Full Stack Projects",
    year: "2021-2022",
    description: "Transitioned to full-stack development, building complete applications with React and Node.js. Learned databases, APIs, and deployment strategies.",
    icon: "🚀",
  },
  {
    phase: "AI & ML Exploration",
    year: "2022-2023",
    description: "Dove deep into machine learning and AI. Completed projects in computer vision, NLP, and deep learning. Integrated ML models with web applications.",
    icon: "🤖",
  },
  {
    phase: "Current Growth",
    year: "2023-Present",
    description: "Combining full-stack expertise with AI/ML knowledge. Building innovative solutions that leverage both domains. Continuously learning and exploring new technologies.",
    icon: "⭐",
  },
];

export default function Experience() {
  const { ref, inView } = useInView({
    threshold: 0.2,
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
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="experience" ref={ref} className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl -z-10" />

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
            My Journey
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            A timeline of growth, learning, and continuous evolution in technology
          </p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="relative max-w-3xl mx-auto"
        >
          {/* Vertical line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-purple-500 via-blue-500 to-cyan-500 opacity-30" />

          {/* Timeline items */}
          <div className="space-y-12">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`flex gap-8 ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
              >
                {/* Content */}
                <div className="flex-1">
                  <motion.div
                    className="glass rounded-xl p-6 border border-accent/20 backdrop-blur-md"
                    whileHover={{
                      borderColor: "rgb(168, 85, 247)",
                      y: -5,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-3xl">{item.icon}</span>
                      <div>
                        <h3 className="text-xl font-bold text-foreground">
                          {item.phase}
                        </h3>
                        <p className="text-sm text-accent font-semibold">
                          {item.year}
                        </p>
                      </div>
                    </div>
                    <p className="text-foreground/70 leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                </div>

                {/* Center dot */}
                <motion.div
                  className="flex justify-center items-start pt-6"
                  animate={{
                    scale: inView ? [1, 1.3, 1] : 1,
                  }}
                  transition={{
                    duration: 2,
                    delay: index * 0.2,
                    repeat: Infinity,
                  }}
                >
                  <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full border-4 border-background shadow-lg shadow-purple-500/50" />
                </motion.div>

                {/* Spacer */}
                <div className="flex-1" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

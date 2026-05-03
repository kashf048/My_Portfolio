import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useState } from "react";

const skillCategories = [
  {
    name: "Frontend",
    skills: ["React.js", "Next.js", "React Native", "Tailwind CSS", "Redux Toolkit"],
    color: "from-purple-500 to-pink-500",
  },
  {
    name: "Backend",
    skills: ["Node.js", "Express.js", "FastAPI", "REST APIs", "JWT Auth"],
    color: "from-blue-500 to-cyan-500",
  },
  {
    name: "Database",
    skills: ["MongoDB", "MySQL", "PostgreSQL"],
    color: "from-green-500 to-emerald-500",
  },
  {
    name: "AI / ML",
    skills: ["Artificial Intelligence", "Machine Learning", "Deep Learning", "NLP", "Computer Vision", "CNN", "LangGraph"],
    color: "from-orange-500 to-red-500",
  },
  {
    name: "Core",
    skills: ["Problem Solving", "DSA", "System Design"],
    color: "from-indigo-500 to-purple-500",
  },
  {
    name: "Tools",
    skills: ["Git & GitHub", "Cloudinary", "Stripe", "Postman"],
    color: "from-yellow-500 to-orange-500",
  },
];

export default function Skills() {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="skills" ref={ref} className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl -z-10" />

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
            Skills & Expertise
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            A comprehensive toolkit built through years of hands-on development and continuous learning
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
              className="group relative"
            >
              {/* Glow effect */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-r ${category.color} rounded-xl opacity-0 blur-xl transition-opacity duration-300`}
                animate={{
                  opacity: hoveredCard === index ? 0.3 : 0,
                }}
              />

              {/* Card */}
              <motion.div
                className="relative glass rounded-xl p-6 border border-accent/20 h-full backdrop-blur-md transition-all duration-300"
                animate={{
                  y: hoveredCard === index ? -5 : 0,
                  borderColor: hoveredCard === index ? "rgb(168, 85, 247)" : "rgba(168, 85, 247, 0.2)",
                }}
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6">
                  <motion.div
                    className={`w-3 h-3 rounded-full bg-gradient-to-r ${category.color}`}
                    animate={{
                      scale: hoveredCard === index ? 1.5 : 1,
                    }}
                  />
                  <h3 className="text-xl font-bold text-foreground">
                    {category.name}
                  </h3>
                </div>

                {/* Skills */}
                <div className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skillIndex}
                      initial={{ opacity: 0, x: -10 }}
                      animate={
                        inView
                          ? { opacity: 1, x: 0 }
                          : { opacity: 0, x: -10 }
                      }
                      transition={{
                        duration: 0.5,
                        delay: skillIndex * 0.05,
                      }}
                      className="flex items-center gap-3"
                    >
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.color}`} />
                      <span className="text-foreground/80 text-sm font-light">
                        {skill}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* Hover indicator */}
                <motion.div
                  className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${category.color} rounded-b-xl`}
                  animate={{
                    scaleX: hoveredCard === index ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

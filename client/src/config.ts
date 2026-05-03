/**
 * Portfolio Configuration
 * Central place for all portfolio settings and content
 */

export const PORTFOLIO_CONFIG = {
  // Personal Information
  name: "Kashf Abbas",
  title: "Full Stack & AI Developer",
  email: "kashfabbas048@gmail.com",
  
  // Social Links
  social: {
    github: "https://github.com/kashf048",
    linkedin: "https://linkedin.com/in/kashf048",
    twitter: "#",
  },

  // Navigation Items
  navigation: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],

  // Hero Section
  hero: {
    roles: [
      "Full Stack Developer",
      "AI Engineer",
      "Machine Learning Enthusiast",
    ],
    description:
      "Crafting elegant solutions at the intersection of full-stack development and artificial intelligence. Passionate about building products that solve real-world problems with clean code and innovative thinking.",
  },

  // About Section
  about: {
    title: "About Me",
    intro:
      "I'm a passionate full-stack developer and AI enthusiast with a deep interest in solving complex problems through elegant code and innovative thinking. My journey spans from building scalable web applications to exploring the frontiers of machine learning and artificial intelligence.",
    description:
      "With expertise in modern web technologies and a strong foundation in data science, I bridge the gap between frontend excellence and backend robustness. I believe in writing clean, maintainable code and creating user experiences that delight.",
    closing:
      "When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or working on AI-driven solutions that make a real-world impact.",
  },

  // Skills
  skills: {
    frontend: ["React.js", "Next.js", "React Native", "Tailwind CSS", "Redux Toolkit"],
    backend: ["Node.js", "Express.js", "FastAPI", "REST APIs", "JWT Auth"],
    database: ["MongoDB", "MySQL", "PostgreSQL"],
    aiml: ["Artificial Intelligence", "Machine Learning", "Deep Learning", "NLP", "Computer Vision", "CNN", "LangGraph"],
    core: ["Problem Solving", "DSA", "System Design"],
    tools: ["Git & GitHub", "Cloudinary", "Stripe", "Postman"],
  },

  // Projects
  projects: [
    {
      id: 1,
      title: "E-Commerce Platform",
      description:
        "Full-featured e-commerce platform with real-time inventory management, payment processing, and admin dashboard.",
      tags: ["React", "Node.js", "MongoDB", "Stripe"],
      demo: "#",
      github: "https://github.com/kashf048",
    },
    {
      id: 2,
      title: "Chat Application",
      description:
        "Real-time chat application with WebSocket integration, user authentication, and message history.",
      tags: ["React", "Node.js", "Socket.io", "PostgreSQL"],
      demo: "#",
      github: "https://github.com/kashf048",
    },
    {
      id: 3,
      title: "AI Personal Life Manager",
      description:
        "AI-powered personal assistant that helps manage tasks, schedules, and provides intelligent recommendations.",
      tags: ["FastAPI", "React", "TensorFlow", "LangGraph"],
      demo: "#",
      github: "https://github.com/kashf048",
    },
    {
      id: 4,
      title: "Real-Time Emotion Detection",
      description:
        "Computer vision project using CNN to detect and classify emotions from facial expressions in real-time.",
      tags: ["Python", "TensorFlow", "OpenCV", "Deep Learning"],
      demo: "#",
      github: "https://github.com/kashf048",
    },
    {
      id: 5,
      title: "Fake News Detector",
      description:
        "Machine learning model to identify and classify fake news using NLP and ensemble learning techniques.",
      tags: ["Python", "NLP", "Scikit-learn", "FastAPI"],
      demo: "#",
      github: "https://github.com/kashf048",
    },
    {
      id: 6,
      title: "Freelancer Toolkit",
      description:
        "Comprehensive platform for freelancers to manage projects, clients, invoices, and track time efficiently.",
      tags: ["Next.js", "Node.js", "PostgreSQL", "Tailwind"],
      demo: "#",
      github: "https://github.com/kashf048",
    },
  ],

  // Experience/Timeline
  experience: [
    {
      phase: "Learning Phase",
      year: "2020-2021",
      description:
        "Started my journey with web development fundamentals, mastering HTML, CSS, and JavaScript. Built first projects and learned the importance of clean code.",
      icon: "📚",
    },
    {
      phase: "Full Stack Projects",
      year: "2021-2022",
      description:
        "Transitioned to full-stack development, building complete applications with React and Node.js. Learned databases, APIs, and deployment strategies.",
      icon: "🚀",
    },
    {
      phase: "AI & ML Exploration",
      year: "2022-2023",
      description:
        "Dove deep into machine learning and AI. Completed projects in computer vision, NLP, and deep learning. Integrated ML models with web applications.",
      icon: "🤖",
    },
    {
      phase: "Current Growth",
      year: "2023-Present",
      description:
        "Combining full-stack expertise with AI/ML knowledge. Building innovative solutions that leverage both domains. Continuously learning and exploring new technologies.",
      icon: "⭐",
    },
  ],

  // Theme Configuration
  theme: {
    defaultTheme: "dark",
    switchable: true,
  },

  // Animation Configuration
  animations: {
    staggerDelay: 0.1,
    duration: 0.6,
    easing: "easeOut",
  },
};

export default PORTFOLIO_CONFIG;

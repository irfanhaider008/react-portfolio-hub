import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Github, Linkedin, Mail, ExternalLink, Layers, Smartphone, Server, Database, Sparkles, Maximize2, Minimize2, ChevronLeft, ChevronRight, Code2, Zap, Star } from "lucide-react";
import projectEcommerce from "@/assets/Myindiciportal.jpg";
import projectFitness from "@/assets/Healthline.jpg";
import projectChat from "@/assets/innovacare.jpg";
import projectTask from "@/assets/Profiix.png";
import projectAnalytics from "@/assets/My indici 2.0.jpg";
import projectFood from "@/assets/Feedme.jpg";
import projectCrypto from "@/assets/Ufoneparts.png";
import projectLearning from "@/assets/Iwantcustom.png";
import projectWeather from "@/assets/ocanalytica.png";
import projectMusic from "@/assets/project-music.jpg";
import projectHealth from "@/assets/project-health.jpg";
import projectTravel from "@/assets/project-travel.jpg";
import projectRealestate from "@/assets/transcript.jpg";
import projectVideo from "@/assets/project-video.jpg";
import projectNft from "@/assets/edu.jpg";

const projects = [
  { title: "Myindici Plus", tech: ["Next.js", "Supabase"], image: projectEcommerce, live: "#" },
  { title: "Healthline NZ", tech: ["React Native", "Firebase"], image: projectFitness, live: "#" },
  { title: "Innovacare", tech: ["React", "Socket.io"], image: projectChat, live: "#" },
  { title: "Profiix Southchase", tech: ["React", "Node.js"], image: projectTask, live: "#" },
  { title: "Myindici2.0", tech: ["Next.js", "D3.js"], image: projectAnalytics, live: "#" },
  { title: "Feed Me", tech: ["React Native", "MongoDB"], image: projectFood, live: "#" },
  { title: "Ufoneparts", tech: ["React", "Web3"], image: projectCrypto, live: "#" },
  { title: "IWantCustomGifts", tech: ["Next.js", "Supabase"], image: projectLearning, live: "#" },
  { title: "OCAnalytica", tech: ["React Native", "API"], image: projectWeather, live: "#" },
  { title: "VideoCalling ChatApp", tech: ["React", "Node.js"], image: projectHealth, live: "#" },
  { title: "Vivasta Logistics App", tech: ["React Native", "Firebase"], image: projectHealth, live: "#" },
  { title: "MDT Nursing App", tech: ["Next.js", "Stripe"], image: projectTravel, live: "#" },
  { title: "Indici Transcriber", tech: ["React", "MongoDB"], image: projectRealestate, live: "#" },
  { title: "Indici-Edu-Parent", tech: ["Next.js", "Web3"], image: projectNft, live: "#" },
];

const skills = [
  { icon: Layers, label: "Frontend", items: "React • Next.js • TypeScript", color: "from-blue-500 to-cyan-400" },
  { icon: Smartphone, label: "Mobile", items: "React Native • Expo", color: "from-purple-500 to-pink-400" },
  { icon: Server, label: "Backend", items: "Node.js • Express", color: "from-orange-500 to-amber-400" },
  { icon: Database, label: "Database", items: "Supabase • Firebase • MongoDB", color: "from-emerald-500 to-teal-400" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 15,
    },
  },
};

const slideVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 20,
    },
  },
  exit: {
    opacity: 0,
    x: -30,
    transition: { duration: 0.2 },
  },
};

const Index = () => {
  const [projectsFullscreen, setProjectsFullscreen] = useState(false);
  const [profileCollapsed, setProfileCollapsed] = useState(false);
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Tab") {
        e.preventDefault();
        setProfileCollapsed(prev => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background">
      <Header />

      <main className="flex-1 pt-14 pb-10 px-3 overflow-hidden relative">
        {/* Animated mesh background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none mesh-gradient" />
        
        {/* Floating orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              y: [0, -40, 0],
              x: [0, 20, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="floating-orb w-96 h-96 bg-primary/20 top-10 -left-20"
          />
          <motion.div
            animate={{
              y: [0, 30, 0],
              x: [0, -30, 0],
              scale: [1, 1.15, 1],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="floating-orb w-[500px] h-[500px] bg-accent/15 bottom-0 -right-40"
          />
          <motion.div
            animate={{
              y: [0, -20, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="floating-orb w-64 h-64 bg-primary/10 top-1/3 right-1/4"
          />
          
          {/* Decorative geometric shapes */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute top-20 right-20 w-40 h-40 border border-primary/20 rounded-3xl opacity-40"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-32 left-1/4 w-32 h-32 border border-accent/20 rounded-full opacity-30"
          />
        </div>

        <div className="h-full max-w-[1600px] mx-auto relative z-10">
          {/* Profile Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={profileCollapsed ? 'collapsed' : 'expanded'}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className={`absolute left-0 top-0 h-full z-20 transition-all duration-500 ease-out ${
                profileCollapsed ? 'w-12' : projectsFullscreen ? 'w-0 opacity-0' : 'w-80'
              }`}
            >
              {profileCollapsed ? (
                <motion.button
                  whileHover={{ scale: 1.02, x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setProfileCollapsed(false)}
                  className="h-full w-12 flex flex-col items-center justify-center gap-2 glass-effect rounded-2xl hover:border-primary/50 transition-all group cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  <span className="text-[10px] font-mono text-muted-foreground writing-mode-vertical rotate-180" style={{ writingMode: 'vertical-rl' }}>
                    Profile
                  </span>
                </motion.button>
              ) : (
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="h-full flex flex-col gap-4 pr-4"
                >
                  {/* Collapse button */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setProfileCollapsed(true)}
                    className="absolute -right-1 top-4 z-10 p-2 rounded-full glass-effect hover:border-primary/50 hover:bg-primary/10 transition-all shadow-lg"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </motion.button>

                  {/* Hero Card */}
                  <motion.div
                    variants={itemVariants}
                    whileHover={{ scale: 1.01, y: -2 }}
                    className="p-6 rounded-2xl glass-effect-strong relative overflow-hidden group border-glow"
                  >
                    {/* Animated gradient background */}
                    <div className="absolute inset-0 opacity-30">
                      <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-primary/30 to-transparent rounded-full blur-2xl animate-morph" />
                      <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-accent/25 to-transparent rounded-full blur-xl animate-float" />
                    </div>
                    
                    <div className="relative z-10">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.3, type: "spring" }}
                        className="flex items-center gap-2 mb-4"
                      >
                        <div className="relative">
                          <Sparkles className="w-5 h-5 text-primary" />
                          <motion.div
                            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0.8, 0.5] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="absolute inset-0 bg-primary/40 blur-md rounded-full"
                          />
                        </div>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-primary bg-primary/15 px-3 py-1.5 rounded-full border border-primary/30 backdrop-blur-sm">
                          Available for Hire
                        </span>
                      </motion.div>
                      
                      <h1 className="text-3xl font-display font-bold mb-3">
                        <span className="text-gradient-animated">Full Stack</span>
                        <br />
                        <span className="text-foreground">Developer</span>
                      </h1>
                      
                      <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
                        Building modern web & mobile applications with cutting-edge technologies
                      </p>
                      
                      <div className="flex gap-6 pt-4 border-t border-border/50">
                        {[
                          { value: "4+", label: "Years" },
                          { value: "30+", label: "Projects" },
                          { value: "50+", label: "Clients" },
                        ].map((stat, idx) => (
                          <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 + idx * 0.1 }}
                            className="text-center group/stat"
                          >
                            <motion.span
                              whileHover={{ scale: 1.1 }}
                              className="text-2xl font-bold text-gradient block"
                            >
                              {stat.value}
                            </motion.span>
                            <p className="text-[10px] text-muted-foreground mt-1 group-hover/stat:text-primary transition-colors">
                              {stat.label}
                            </p>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </motion.div>

                  {/* Skills Section */}
                  <motion.div
                    variants={itemVariants}
                    className="rounded-2xl glass-effect-strong overflow-hidden border-glow"
                  >
                    <div className="p-4 border-b border-border/50 flex items-center gap-2">
                      <Code2 className="w-4 h-4 text-primary" />
                      <span className="text-sm font-semibold text-primary font-display">Tech Stack</span>
                    </div>
                    <motion.div
                      variants={containerVariants}
                      className="grid grid-cols-2 gap-3 p-4"
                    >
                      {skills.map((skill, idx) => (
                        <motion.div
                          key={skill.label}
                          variants={itemVariants}
                          whileHover={{ scale: 1.05, y: -4 }}
                          className="skill-card p-4 group cursor-pointer"
                        >
                          <motion.div
                            whileHover={{ rotate: [0, -10, 10, 0] }}
                            transition={{ duration: 0.4 }}
                            className="relative mb-3"
                          >
                            <div className={`absolute inset-0 bg-gradient-to-br ${skill.color} blur-xl opacity-0 group-hover:opacity-40 transition-opacity`} />
                            <skill.icon className="w-6 h-6 text-primary relative z-10" />
                          </motion.div>
                          <h3 className="text-xs font-semibold mb-1 font-display">{skill.label}</h3>
                          <p className="text-[10px] text-muted-foreground font-mono leading-relaxed">{skill.items}</p>
                        </motion.div>
                      ))}
                    </motion.div>
                  </motion.div>

                  {/* Quick Stats */}
                  <motion.div
                    variants={itemVariants}
                    className="rounded-2xl glass-effect p-4 mt-auto flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-primary" />
                      <span className="text-xs text-muted-foreground">Quick actions</span>
                    </div>
                    <div className="flex gap-2">
                      <motion.a
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        whileTap={{ scale: 0.9 }}
                        href="https://github.com"
                        className="p-2 rounded-xl bg-primary/10 border border-primary/20 hover:bg-primary/20 transition-all"
                      >
                        <Github className="w-4 h-4 text-primary" />
                      </motion.a>
                      <motion.a
                        whileHover={{ scale: 1.1, rotate: -5 }}
                        whileTap={{ scale: 0.9 }}
                        href="https://linkedin.com"
                        className="p-2 rounded-xl bg-primary/10 border border-primary/20 hover:bg-primary/20 transition-all"
                      >
                        <Linkedin className="w-4 h-4 text-primary" />
                      </motion.a>
                      <motion.a
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        href="mailto:hello@dev.com"
                        className="p-2 rounded-xl bg-primary text-primary-foreground hover:shadow-lg transition-all"
                      >
                        <Mail className="w-4 h-4" />
                      </motion.a>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Projects Section */}
          <motion.div
            layout
            className={`h-full transition-all duration-500 ease-out ${
              projectsFullscreen
                ? 'ml-0'
                : profileCollapsed
                  ? 'ml-16'
                  : 'ml-[21rem]'
            }`}
          >
            <motion.div
              layout
              className="rounded-2xl glass-effect-strong flex flex-col h-full overflow-hidden border-glow"
            >
              <div className="flex items-center justify-between p-4 border-b border-border/50">
                <div className="flex items-center gap-4">
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="relative"
                  >
                    <Star className="w-5 h-5 text-primary" />
                  </motion.div>
                  <span className="text-base font-semibold text-primary font-display">Featured Projects</span>
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-xs font-mono text-primary-foreground bg-gradient-to-r from-primary to-accent px-3 py-1 rounded-full shadow-lg"
                  >
                    {projects.length}
                  </motion.span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setProjectsFullscreen(!projectsFullscreen)}
                  className="p-2.5 rounded-xl glass-effect hover:bg-primary/10 transition-colors group"
                  title={projectsFullscreen ? "Exit fullscreen" : "Fullscreen"}
                >
                  {projectsFullscreen ? (
                    <Minimize2 className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
                  ) : (
                    <Maximize2 className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
                  )}
                </motion.button>
              </div>

              <div className="flex-1 overflow-y-auto scrollbar-thin p-4">
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className={`grid gap-4 ${
                    projectsFullscreen
                      ? 'grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6'
                      : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
                  }`}
                >
                  {projects.map((project, idx) => (
                    <motion.div
                      key={project.title}
                      variants={itemVariants}
                      whileHover={{ y: -8, scale: 1.02 }}
                      onHoverStart={() => setHoveredProject(idx)}
                      onHoverEnd={() => setHoveredProject(null)}
                      className="project-card group p-4 cursor-pointer relative"
                    >
                      {/* Hover glow effect */}
                      <AnimatePresence>
                        {hoveredProject === idx && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent rounded-2xl pointer-events-none"
                          />
                        )}
                      </AnimatePresence>

                      <div className="relative overflow-hidden rounded-xl mb-3">
                        <motion.img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-24 object-cover"
                          whileHover={{ scale: 1.15 }}
                          transition={{ duration: 0.5 }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent opacity-60" />
                        
                        {/* Shine overlay on hover */}
                        <motion.div
                          initial={{ x: '-100%' }}
                          whileHover={{ x: '100%' }}
                          transition={{ duration: 0.6 }}
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none"
                        />
                        
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          whileHover={{ opacity: 1, y: 0 }}
                          className="absolute bottom-2 right-2 flex gap-1.5"
                        >
                          <motion.a
                            whileHover={{ scale: 1.2 }}
                            whileTap={{ scale: 0.9 }}
                            href={project.live}
                            className="p-2 bg-background/95 backdrop-blur-sm rounded-lg hover:bg-primary hover:text-primary-foreground transition-all shadow-lg"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </motion.a>
                        </motion.div>
                      </div>

                      <h3 className="text-sm font-semibold truncate group-hover:text-primary transition-colors font-display">
                        {project.title}
                      </h3>
                      
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {project.tech.map((t, techIdx) => (
                          <motion.span
                            key={t}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: idx * 0.05 + techIdx * 0.05 }}
                            className="text-[9px] font-mono text-primary bg-primary/10 px-2 py-1 rounded-md border border-primary/20 hover:bg-primary/20 transition-colors"
                          >
                            {t}
                          </motion.span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Tab hint */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[10px] text-muted-foreground/60 font-mono flex items-center gap-2"
        >
          Press
          <kbd className="px-2 py-1 bg-secondary/80 backdrop-blur-sm rounded-lg border border-border text-foreground/80 font-semibold shadow-sm">
            Tab
          </kbd>
          to toggle profile
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
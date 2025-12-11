import { useState, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Github, Linkedin, Mail, ExternalLink, Layers, Smartphone, Server, Database, Sparkles, Maximize2, Minimize2, ChevronLeft, ChevronRight, Code2, Zap, Star, ArrowUpRight, Terminal, Rocket } from "lucide-react";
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
  { title: "Myindici Plus", tech: ["Next.js", "Supabase"], image: projectEcommerce, live: "#", category: "Healthcare" },
  { title: "Healthline NZ", tech: ["React Native", "Firebase"], image: projectFitness, live: "#", category: "Health" },
  { title: "Innovacare", tech: ["React", "Socket.io"], image: projectChat, live: "#", category: "Medical" },
  { title: "Profiix Southchase", tech: ["React", "Node.js"], image: projectTask, live: "#", category: "Business" },
  { title: "Myindici2.0", tech: ["Next.js", "D3.js"], image: projectAnalytics, live: "#", category: "Analytics" },
  { title: "Feed Me", tech: ["React Native", "MongoDB"], image: projectFood, live: "#", category: "Food" },
  { title: "Ufoneparts", tech: ["React", "Web3"], image: projectCrypto, live: "#", category: "E-commerce" },
  { title: "IWantCustomGifts", tech: ["Next.js", "Supabase"], image: projectLearning, live: "#", category: "E-commerce" },
  { title: "OCAnalytica", tech: ["React Native", "API"], image: projectWeather, live: "#", category: "Analytics" },
  { title: "VideoCalling ChatApp", tech: ["React", "Node.js"], image: projectHealth, live: "#", category: "Communication" },
  { title: "Vivasta Logistics App", tech: ["React Native", "Firebase"], image: projectHealth, live: "#", category: "Logistics" },
  { title: "MDT Nursing App", tech: ["Next.js", "Stripe"], image: projectTravel, live: "#", category: "Healthcare" },
  { title: "Indici Transcriber", tech: ["React", "MongoDB"], image: projectRealestate, live: "#", category: "AI" },
  { title: "Indici-Edu-Parent", tech: ["Next.js", "Web3"], image: projectNft, live: "#", category: "Education" },
];

const skills = [
  { icon: Layers, label: "Frontend", items: "React • Next.js • TypeScript", color: "from-blue-500 to-indigo-500", highlight: "hsl(230 80% 55%)" },
  { icon: Smartphone, label: "Mobile", items: "React Native • Expo", color: "from-rose-500 to-pink-500", highlight: "hsl(340 75% 55%)" },
  { icon: Server, label: "Backend", items: "Node.js • Express", color: "from-amber-500 to-orange-500", highlight: "hsl(30 90% 55%)" },
  { icon: Database, label: "Database", items: "Supabase • Firebase • MongoDB", color: "from-emerald-500 to-teal-500", highlight: "hsl(160 70% 45%)" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.92, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      type: "spring" as const,
      stiffness: 120,
      damping: 18,
    },
  },
};

const slideVariants = {
  hidden: { opacity: 0, x: -40, scale: 0.95 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 20,
    },
  },
  exit: {
    opacity: 0,
    x: -40,
    scale: 0.95,
    transition: { duration: 0.25 },
  },
};

const Index = () => {
  const [projectsFullscreen, setProjectsFullscreen] = useState(false);
  const [profileCollapsed, setProfileCollapsed] = useState(false);
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const springConfig = { damping: 25, stiffness: 150 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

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

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [cursorX, cursorY]);

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background perspective-1000">
      <Header />

      {/* Custom cursor glow effect */}
      <motion.div
        className="fixed w-80 h-80 pointer-events-none z-0 opacity-30"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: "-50%",
          translateY: "-50%",
          background: "radial-gradient(circle, hsl(var(--primary) / 0.15) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <main className="flex-1 pt-14 pb-10 px-4 overflow-hidden relative">
        {/* Enhanced animated mesh background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 mesh-gradient" />
          <div className="absolute inset-0 hero-gradient opacity-60" />
          
          {/* Animated grid lines */}
          <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        
        {/* Floating orbs with enhanced animations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              y: [0, -60, 0],
              x: [0, 40, 0],
              scale: [1, 1.15, 1],
              rotate: [0, 180, 360],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            className="floating-orb w-[500px] h-[500px] bg-primary/15 -top-32 -left-32"
          />
          <motion.div
            animate={{
              y: [0, 50, 0],
              x: [0, -50, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="floating-orb w-[600px] h-[600px] bg-accent/10 -bottom-48 -right-48"
          />
          <motion.div
            animate={{
              y: [0, -30, 0],
              scale: [1, 1.3, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 4 }}
            className="floating-orb w-80 h-80 bg-primary/8 top-1/3 right-1/4"
          />
          
          {/* Decorative geometric shapes */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="absolute top-24 right-32 w-48 h-48 border border-primary/10 rounded-[3rem] opacity-30"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-40 left-1/4 w-36 h-36 border border-accent/15 rounded-full opacity-25"
          />
          <motion.div
            animate={{ rotate: 360, scale: [1, 1.1, 1] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/2 right-1/3 w-24 h-24 border border-primary/10 rotate-45 opacity-20"
          />
        </div>

        <div className="h-full max-w-[1700px] mx-auto relative z-10 preserve-3d">
          {/* Profile Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={profileCollapsed ? 'collapsed' : 'expanded'}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className={`absolute left-0 top-0 h-full z-20 transition-all duration-700 ease-out ${
                profileCollapsed ? 'w-14' : projectsFullscreen ? 'w-0 opacity-0' : 'w-[340px]'
              }`}
            >
              {profileCollapsed ? (
                <motion.button
                  whileHover={{ scale: 1.02, x: 6 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setProfileCollapsed(false)}
                  className="h-full w-14 flex flex-col items-center justify-center gap-3 glass-effect-strong rounded-3xl hover:border-primary/40 transition-all group cursor-pointer premium-shadow"
                >
                  <motion.div
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </motion.div>
                  <span className="text-[9px] font-mono text-muted-foreground writing-mode-vertical rotate-180 tracking-widest uppercase" style={{ writingMode: 'vertical-rl' }}>
                    Profile
                  </span>
                </motion.button>
              ) : (
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="h-full flex flex-col gap-5 pr-5"
                >
                  {/* Collapse button */}
                  <motion.button
                    whileHover={{ scale: 1.15, rotate: 180 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setProfileCollapsed(true)}
                    className="absolute -right-0 top-5 z-10 p-2.5 rounded-2xl glass-effect-strong hover:border-primary/40 hover:bg-primary/10 transition-all premium-shadow"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </motion.button>

                  {/* Hero Card */}
                  <motion.div
                    variants={itemVariants}
                    whileHover={{ scale: 1.01, y: -4 }}
                    className="p-7 rounded-3xl glass-effect-strong relative overflow-hidden group border-glow premium-shadow"
                  >
                    {/* Animated gradient background */}
                    <div className="absolute inset-0 opacity-40">
                      <motion.div 
                        animate={{ 
                          scale: [1, 1.2, 1],
                          rotate: [0, 90, 0],
                        }}
                        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -top-20 -right-20 w-60 h-60 bg-gradient-to-br from-primary/25 to-accent/15 rounded-full blur-3xl"
                      />
                      <motion.div 
                        animate={{ 
                          scale: [1.2, 1, 1.2],
                          rotate: [0, -90, 0],
                        }}
                        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -bottom-16 -left-16 w-48 h-48 bg-gradient-to-tr from-accent/20 to-primary/10 rounded-full blur-2xl"
                      />
                    </div>
                    
                    <div className="relative z-10">
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
                        className="flex items-center gap-2.5 mb-5"
                      >
                        <div className="relative">
                          <Rocket className="w-5 h-5 text-primary" />
                          <motion.div
                            animate={{ scale: [1, 1.8, 1], opacity: [0.4, 0.7, 0.4] }}
                            transition={{ duration: 2.5, repeat: Infinity }}
                            className="absolute inset-0 bg-primary/50 blur-lg rounded-full"
                          />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-primary bg-primary/10 px-4 py-2 rounded-full border border-primary/25 backdrop-blur-sm font-mono">
                          Open to Work
                        </span>
                      </motion.div>
                      
                      <h1 className="text-4xl font-display font-bold mb-4 leading-[1.1]">
                        <motion.span 
                          className="text-gradient-animated block"
                          animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                          transition={{ duration: 6, repeat: Infinity }}
                        >
                          Full Stack
                        </motion.span>
                        <span className="text-foreground">Developer</span>
                      </h1>
                      
                      <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                        Crafting exceptional digital experiences with modern technologies & clean code
                      </p>
                      
                      <div className="flex gap-8 pt-5 border-t border-border/40">
                        {[
                          { value: "4+", label: "Years Exp" },
                          { value: "30+", label: "Projects" },
                          { value: "50+", label: "Clients" },
                        ].map((stat, idx) => (
                          <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 + idx * 0.12 }}
                            className="text-center group/stat"
                          >
                            <motion.span
                              whileHover={{ scale: 1.15 }}
                              className="text-3xl font-display font-bold text-gradient block"
                            >
                              {stat.value}
                            </motion.span>
                            <p className="text-[9px] text-muted-foreground mt-1.5 group-hover/stat:text-primary transition-colors font-mono uppercase tracking-wider">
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
                    className="rounded-3xl glass-effect-strong overflow-hidden border-glow premium-shadow flex-1"
                  >
                    <div className="p-5 border-b border-border/40 flex items-center gap-3">
                      <motion.div
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 4, repeat: Infinity }}
                      >
                        <Terminal className="w-5 h-5 text-primary" />
                      </motion.div>
                      <span className="text-sm font-bold text-foreground font-display tracking-tight">Tech Stack</span>
                    </div>
                    <motion.div
                      variants={containerVariants}
                      className="grid grid-cols-2 gap-4 p-5"
                    >
                      {skills.map((skill, idx) => (
                        <motion.div
                          key={skill.label}
                          variants={itemVariants}
                          whileHover={{ scale: 1.05, y: -6, rotateX: 5 }}
                          className="skill-card p-5 group cursor-pointer preserve-3d"
                        >
                          <motion.div
                            whileHover={{ rotate: [0, -15, 15, 0], scale: 1.1 }}
                            transition={{ duration: 0.5 }}
                            className="relative mb-4"
                          >
                            <div className={`absolute inset-0 bg-gradient-to-br ${skill.color} blur-2xl opacity-0 group-hover:opacity-50 transition-all duration-500`} />
                            <div className={`w-10 h-10 rounded-2xl bg-gradient-to-br ${skill.color} flex items-center justify-center relative z-10 shadow-lg`}>
                              <skill.icon className="w-5 h-5 text-white" />
                            </div>
                          </motion.div>
                          <h3 className="text-sm font-bold mb-1.5 font-display">{skill.label}</h3>
                          <p className="text-[10px] text-muted-foreground font-mono leading-relaxed tracking-wide">{skill.items}</p>
                        </motion.div>
                      ))}
                    </motion.div>
                  </motion.div>

                  {/* Quick Actions */}
                  <motion.div
                    variants={itemVariants}
                    className="rounded-3xl glass-effect-strong p-5 flex items-center justify-between premium-shadow"
                  >
                    <div className="flex items-center gap-3">
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <Zap className="w-5 h-5 text-primary" />
                      </motion.div>
                      <span className="text-xs text-muted-foreground font-medium">Connect</span>
                    </div>
                    <div className="flex gap-2.5">
                      <motion.a
                        whileHover={{ scale: 1.15, rotate: 8, y: -2 }}
                        whileTap={{ scale: 0.9 }}
                        href="https://github.com"
                        className="p-2.5 rounded-2xl bg-foreground/5 border border-border/50 hover:bg-primary/15 hover:border-primary/30 transition-all hover:shadow-lg"
                      >
                        <Github className="w-4 h-4 text-foreground/70 group-hover:text-primary" />
                      </motion.a>
                      <motion.a
                        whileHover={{ scale: 1.15, rotate: -8, y: -2 }}
                        whileTap={{ scale: 0.9 }}
                        href="https://linkedin.com"
                        className="p-2.5 rounded-2xl bg-foreground/5 border border-border/50 hover:bg-primary/15 hover:border-primary/30 transition-all hover:shadow-lg"
                      >
                        <Linkedin className="w-4 h-4 text-foreground/70" />
                      </motion.a>
                      <motion.a
                        whileHover={{ scale: 1.15, y: -2 }}
                        whileTap={{ scale: 0.9 }}
                        href="mailto:hello@dev.com"
                        className="p-2.5 rounded-2xl bg-gradient-to-r from-primary to-accent text-primary-foreground hover:shadow-lg hover:shadow-primary/25 transition-all"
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
            className={`h-full transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              projectsFullscreen
                ? 'ml-0'
                : profileCollapsed
                  ? 'ml-20'
                  : 'ml-[360px]'
            }`}
          >
            <motion.div
              layout
              className="rounded-3xl glass-effect-strong flex flex-col h-full overflow-hidden border-glow premium-shadow"
            >
              <div className="flex items-center justify-between p-5 border-b border-border/40">
                <div className="flex items-center gap-4">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    className="relative"
                  >
                    <Star className="w-5 h-5 text-primary fill-primary/20" />
                  </motion.div>
                  <span className="text-lg font-bold text-foreground font-display tracking-tight">Featured Work</span>
                  <motion.span
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 200 }}
                    className="text-[10px] font-mono font-bold text-primary-foreground bg-gradient-to-r from-primary via-accent to-primary px-4 py-1.5 rounded-full shadow-lg"
                  >
                    {projects.length} Projects
                  </motion.span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setProjectsFullscreen(!projectsFullscreen)}
                  className="p-3 rounded-2xl glass-effect hover:bg-primary/10 transition-all group"
                  title={projectsFullscreen ? "Exit fullscreen" : "Fullscreen"}
                >
                  {projectsFullscreen ? (
                    <Minimize2 className="w-4 h-4 text-primary" />
                  ) : (
                    <Maximize2 className="w-4 h-4 text-primary" />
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
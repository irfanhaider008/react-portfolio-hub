import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Github, Linkedin, Mail, ExternalLink, Layers, Smartphone, Server, Database, Sparkles, Maximize2, Minimize2, ChevronLeft, ChevronRight } from "lucide-react";
import projectEcommerce from "@/assets/project-ecommerce.jpg";
import projectFitness from "@/assets/project-fitness.jpg";
import projectChat from "@/assets/project-chat.jpg";
import projectTask from "@/assets/project-task.jpg";
import projectAnalytics from "@/assets/project-analytics.jpg";
import projectFood from "@/assets/project-food.jpg";
import projectCrypto from "@/assets/project-crypto.jpg";
import projectLearning from "@/assets/project-learning.jpg";
import projectWeather from "@/assets/project-weather.jpg";
import projectMusic from "@/assets/project-music.jpg";
import projectHealth from "@/assets/project-health.jpg";
import projectTravel from "@/assets/project-travel.jpg";
import projectRealestate from "@/assets/project-realestate.jpg";
import projectVideo from "@/assets/project-video.jpg";
import projectNft from "@/assets/project-nft.jpg";

const projects = [
  { title: "E-Commerce Platform", tech: ["Next.js", "Supabase"], image: projectEcommerce, github: "#", live: "#" },
  { title: "Fitness Tracker", tech: ["React Native", "Firebase"], image: projectFitness, github: "#", live: "#" },
  { title: "Chat Application", tech: ["React", "Socket.io"], image: projectChat, github: "#", live: "#" },
  { title: "Task Manager", tech: ["React", "Node.js"], image: projectTask, github: "#", live: "#" },
  { title: "Analytics Dashboard", tech: ["Next.js", "D3.js"], image: projectAnalytics, github: "#", live: "#" },
  { title: "Food Delivery App", tech: ["React Native", "MongoDB"], image: projectFood, github: "#", live: "#" },
  { title: "Crypto Trading", tech: ["React", "Web3"], image: projectCrypto, github: "#", live: "#" },
  { title: "Learning Platform", tech: ["Next.js", "Supabase"], image: projectLearning, github: "#", live: "#" },
  { title: "Weather App", tech: ["React Native", "API"], image: projectWeather, github: "#", live: "#" },
  { title: "Music Streaming", tech: ["React", "Node.js"], image: projectMusic, github: "#", live: "#" },
  { title: "Healthcare App", tech: ["React Native", "Firebase"], image: projectHealth, github: "#", live: "#" },
  { title: "Travel Booking", tech: ["Next.js", "Stripe"], image: projectTravel, github: "#", live: "#" },
  { title: "Real Estate", tech: ["React", "MongoDB"], image: projectRealestate, github: "#", live: "#" },
  { title: "Video Conference", tech: ["React", "WebRTC"], image: projectVideo, github: "#", live: "#" },
  { title: "NFT Marketplace", tech: ["Next.js", "Web3"], image: projectNft, github: "#", live: "#" },
];

const skills = [
  { icon: Layers, label: "Frontend", items: "React • Next.js • TypeScript" },
  { icon: Smartphone, label: "Mobile", items: "React Native • Expo" },
  { icon: Server, label: "Backend", items: "Node.js • Express" },
  { icon: Database, label: "Database", items: "Supabase • Firebase • MongoDB" },
];

const Index = () => {
  const [projectsFullscreen, setProjectsFullscreen] = useState(false);
  const [profileCollapsed, setProfileCollapsed] = useState(false);

  // Tab key to toggle profile panel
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
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse-glow" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-float" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/3 rounded-full blur-3xl" />
        </div>

        <div className="h-full max-w-[1600px] mx-auto relative z-10">
          {/* Profile Panel - Collapsible to corner */}
          <div 
            className={`absolute left-0 top-0 h-full z-20 transition-all duration-500 ease-out ${
              profileCollapsed ? 'w-12' : projectsFullscreen ? 'w-0 opacity-0' : 'w-80'
            }`}
          >
            {profileCollapsed ? (
              <button
                onClick={() => setProfileCollapsed(false)}
                className="h-full w-12 flex flex-col items-center justify-center gap-2 card-gradient border border-border rounded-xl hover:border-primary/50 transition-all group"
              >
                <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                <span className="text-[10px] font-mono text-muted-foreground writing-mode-vertical rotate-180" style={{ writingMode: 'vertical-rl' }}>
                  Profile
                </span>
              </button>
            ) : (
              <div className="h-full flex flex-col gap-3 pr-3">
                {/* Collapse button */}
                <button
                  onClick={() => setProfileCollapsed(true)}
                  className="absolute -right-1 top-4 z-10 p-1.5 rounded-full bg-secondary border border-border hover:border-primary/50 hover:bg-primary/10 transition-all"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {/* Hero Card */}
                <div className="p-5 rounded-xl card-gradient border border-border relative overflow-hidden group hover:border-primary/40 transition-all duration-300">
                  <div className="absolute top-2 right-2 w-32 h-32 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-colors" />
                  <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-accent/10 rounded-full blur-xl" />
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="relative">
                        <Sparkles className="w-4 h-4 text-primary animate-pulse" />
                        <div className="absolute inset-0 bg-primary/30 blur-md" />
                      </div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-primary bg-primary/10 px-2.5 py-1 rounded-full border border-primary/20 animate-pulse-glow">
                        Available for Hire
                      </span>
                    </div>
                    <h1 className="text-2xl font-bold mb-2">
                      <span className="text-gradient">Full Stack</span>
                      <br />
                      <span className="text-foreground">Developer</span>
                    </h1>
                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                      Building modern web & mobile applications with cutting-edge technologies
                    </p>
                    <div className="flex gap-6 pt-3 border-t border-border/50">
                      <div className="text-center">
                        <span className="text-xl font-bold text-gradient">5+</span>
                        <p className="text-[9px] text-muted-foreground mt-0.5">Years</p>
                      </div>
                      <div className="text-center">
                        <span className="text-xl font-bold text-gradient">50+</span>
                        <p className="text-[9px] text-muted-foreground mt-0.5">Projects</p>
                      </div>
                      <div className="text-center">
                        <span className="text-xl font-bold text-gradient">30+</span>
                        <p className="text-[9px] text-muted-foreground mt-0.5">Clients</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Skills Section */}
                <div className="rounded-xl card-gradient border border-border overflow-hidden hover:border-primary/30 transition-all">
                  <div className="p-3 border-b border-border/50">
                    <span className="text-xs font-semibold">Tech Stack</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 p-3">
                    {skills.map((skill, idx) => (
                      <div 
                        key={skill.label} 
                        className="skill-card p-3 group hover:scale-105"
                        style={{ animationDelay: `${idx * 100}ms` }}
                      >
                        <div className="relative">
                          <skill.icon className="w-5 h-5 text-primary mb-2 group-hover:scale-110 transition-transform" />
                          <div className="absolute inset-0 bg-primary/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <h3 className="text-[11px] font-semibold">{skill.label}</h3>
                        <p className="text-[9px] text-muted-foreground font-mono leading-tight">{skill.items}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Contact Links */}
                <div className="rounded-xl card-gradient border border-border p-3 mt-auto hover:border-primary/30 transition-all">
                  <p className="text-[10px] text-muted-foreground mb-2">Let's Connect</p>
                  <div className="flex gap-2">
                    <a href="https://github.com" className="flex-1 p-2 rounded-lg bg-secondary/50 hover:bg-primary/20 hover:scale-105 transition-all flex items-center justify-center group">
                      <Github className="w-4 h-4 group-hover:text-primary transition-colors" />
                    </a>
                    <a href="https://linkedin.com" className="flex-1 p-2 rounded-lg bg-secondary/50 hover:bg-primary/20 hover:scale-105 transition-all flex items-center justify-center group">
                      <Linkedin className="w-4 h-4 group-hover:text-primary transition-colors" />
                    </a>
                    <a href="mailto:hello@dev.com" className="flex-1 p-2 rounded-lg bg-primary text-primary-foreground hover:scale-105 transition-all flex items-center justify-center">
                      <Mail className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Projects Section */}
          <div 
            className={`h-full transition-all duration-500 ease-out ${
              projectsFullscreen 
                ? 'ml-0' 
                : profileCollapsed 
                  ? 'ml-16' 
                  : 'ml-[21rem]'
            }`}
          >
            <div className="rounded-xl card-gradient border border-border flex flex-col h-full overflow-hidden hover:border-primary/30 transition-all">
              <div className="flex items-center justify-between p-3 border-b border-border/50">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold">Projects</span>
                  <span className="text-[10px] font-mono text-primary bg-primary/10 px-2.5 py-1 rounded-full border border-primary/20">
                    {projects.length}
                  </span>
                </div>
                <button
                  onClick={() => setProjectsFullscreen(!projectsFullscreen)}
                  className="p-2 rounded-lg hover:bg-secondary/50 transition-colors group"
                  title={projectsFullscreen ? "Exit fullscreen" : "Fullscreen"}
                >
                  {projectsFullscreen ? (
                    <Minimize2 className="w-4 h-4 group-hover:text-primary transition-colors" />
                  ) : (
                    <Maximize2 className="w-4 h-4 group-hover:text-primary transition-colors" />
                  )}
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto scrollbar-thin p-3">
                <div className={`grid gap-3 ${
                  projectsFullscreen 
                    ? 'grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6' 
                    : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
                }`}>
                  {projects.map((project, idx) => (
                    <div 
                      key={project.title} 
                      className="project-card group p-3 hover:scale-[1.02] transition-all duration-300 animate-fade-up"
                      style={{ animationDelay: `${idx * 50}ms` }}
                    >
                      <div className="relative overflow-hidden rounded-lg mb-2">
                        <img 
                          src={project.image} 
                          alt={project.title}
                          className="w-full h-20 object-cover transition-all duration-500 group-hover:scale-110 group-hover:brightness-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-70" />
                        <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors" />
                        <div className="absolute bottom-1.5 right-1.5 flex gap-1 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                          <a href={project.github} className="p-1.5 bg-background/90 rounded-md hover:bg-primary hover:text-primary-foreground transition-all">
                            <Github className="w-3 h-3" />
                          </a>
                          <a href={project.live} className="p-1.5 bg-background/90 rounded-md hover:bg-primary hover:text-primary-foreground transition-all">
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                      <h3 className="text-[11px] font-semibold truncate group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <div className="flex flex-wrap gap-1 mt-1.5">
                        {project.tech.map((t) => (
                          <span key={t} className="text-[8px] font-mono text-primary/80 bg-primary/10 px-1.5 py-0.5 rounded border border-primary/10">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tab hint */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[10px] text-muted-foreground/50 font-mono">
          Press <kbd className="px-1.5 py-0.5 bg-secondary/50 rounded border border-border/50 text-foreground/70">Tab</kbd> to toggle profile
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Index;

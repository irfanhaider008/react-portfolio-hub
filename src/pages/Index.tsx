import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Github, Linkedin, Mail, ExternalLink, Layers, Smartphone, Server, Database, Sparkles, ChevronDown, ChevronUp, X } from "lucide-react";
import { Button } from "@/components/ui/button";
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
  const [showSkills, setShowSkills] = useState(true);
  const [showProjects, setShowProjects] = useState(true);
  const [showContact, setShowContact] = useState(true);

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <Header />

      <main className="flex-1 pt-14 pb-10 px-3 overflow-hidden">
        <div className="h-full grid grid-cols-12 gap-3 max-w-[1600px] mx-auto">
          
          {/* Left Column - Hero & Skills */}
          <div className="col-span-12 lg:col-span-4 flex flex-col gap-3 overflow-hidden">
            {/* Hero Card */}
            <div className="p-4 rounded-xl card-gradient border border-border relative overflow-hidden flex-shrink-0">
              <div className="absolute top-2 right-2 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-3 h-3 text-primary" />
                  <span className="text-[9px] font-mono uppercase tracking-wider text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                    Available
                  </span>
                </div>
                <h1 className="text-xl font-bold mb-1">
                  <span className="text-gradient">Full Stack</span> Developer
                </h1>
                <p className="text-xs text-muted-foreground mb-3">
                  Building modern web & mobile apps
                </p>
                {/* <div className="flex gap-2 mb-3">
                  <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 text-[10px] h-7 px-3">
                    <a href="mailto:hello@dev.com">Hire Me</a>
                  </Button>
                  <Button size="sm" variant="outline" className="text-[10px] h-7 px-3">
                    <a href="#projects">Projects</a>
                  </Button>
                </div> */}
                <div className="flex gap-4 pt-2 border-t border-border/50">
                  <div><span className="text-sm font-bold text-primary">5+</span><span className="text-[9px] text-muted-foreground ml-1">Yrs</span></div>
                  <div><span className="text-sm font-bold text-primary">50+</span><span className="text-[9px] text-muted-foreground ml-1">Projects</span></div>
                  <div><span className="text-sm font-bold text-primary">30+</span><span className="text-[9px] text-muted-foreground ml-1">Clients</span></div>
                </div>
              </div>
            </div>

            {/* Skills Panel */}
            <div className="rounded-xl card-gradient border border-border overflow-hidden flex-shrink-0">
              <button 
                onClick={() => setShowSkills(!showSkills)}
                className="w-full flex items-center justify-between p-3 hover:bg-secondary/30 transition-colors"
              >
                <span className="text-xs font-semibold">Tech Stack</span>
                <div className="flex items-center gap-1">
                  {showSkills ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  <button 
                    onClick={(e) => { e.stopPropagation(); setShowSkills(false); }}
                    className="p-1 hover:bg-destructive/20 rounded transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              </button>
              {showSkills && (
                <div className="grid grid-cols-2 gap-2 p-3 pt-0">
                  {skills.map((skill) => (
                    <div key={skill.label} className="skill-card p-2">
                      <skill.icon className="w-4 h-4 text-primary mb-1" />
                      <h3 className="text-[10px] font-semibold">{skill.label}</h3>
                      <p className="text-[8px] text-muted-foreground font-mono leading-tight">{skill.items}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Contact Panel */}
            {/* <div className="rounded-xl card-gradient border border-border overflow-hidden mt-auto flex-shrink-0">
              <button 
                onClick={() => setShowContact(!showContact)}
                className="w-full flex items-center justify-between p-3 hover:bg-secondary/30 transition-colors"
              >
                <span className="text-xs font-semibold">Let's Connect</span>
                <div className="flex items-center gap-1">
                  {showContact ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  <button 
                    onClick={(e) => { e.stopPropagation(); setShowContact(false); }}
                    className="p-1 hover:bg-destructive/20 rounded transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              </button>
              {showContact && (
                <div className="flex items-center justify-between p-3 pt-0">
                  <p className="text-[9px] text-muted-foreground">Open for opportunities</p>
                  <div className="flex gap-1">
                    <a href="https://github.com" className="p-1.5 rounded bg-secondary hover:bg-primary/20 transition-colors">
                      <Github className="w-3 h-3" />
                    </a>
                    <a href="https://linkedin.com" className="p-1.5 rounded bg-secondary hover:bg-primary/20 transition-colors">
                      <Linkedin className="w-3 h-3" />
                    </a>
                    <a href="mailto:hello@dev.com" className="p-1.5 rounded bg-primary text-primary-foreground hover:bg-primary/90">
                      <Mail className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              )}
            </div> */}
          </div>

          {/* Right Column - Projects */}
          <div className="col-span-12 lg:col-span-8 flex flex-col overflow-hidden">
            <div className="rounded-xl card-gradient border border-border flex flex-col h-full overflow-hidden">
              <button 
                onClick={() => setShowProjects(!showProjects)}
                className="flex items-center justify-between p-3 hover:bg-secondary/30 transition-colors flex-shrink-0"
              >
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold">Projects</span>
                  <span className="text-[9px] font-mono text-primary bg-primary/10 px-2 py-0.5 rounded-full">15</span>
                </div>
                <div className="flex items-center gap-1">
                  {showProjects ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  <button 
                    onClick={(e) => { e.stopPropagation(); setShowProjects(false); }}
                    className="p-1 hover:bg-destructive/20 rounded transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              </button>
              
              {showProjects && (
                <div className="flex-1 overflow-y-auto scrollbar-thin p-3 pt-0">
                  <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-2">
                    {projects.map((project) => (
                      <div key={project.title} className="project-card group p-2">
                        <div className="relative overflow-hidden rounded-lg mb-2">
                          <img 
                            src={project.image} 
                            alt={project.title}
                            className="w-full h-16 object-cover transition-transform duration-300 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60" />
                          <div className="absolute bottom-1 right-1 flex gap-1">
                            <a href={project.github} className="p-1 bg-background/80 rounded hover:bg-primary transition-colors">
                              <Github className="w-2.5 h-2.5" />
                            </a>
                            <a href={project.live} className="p-1 bg-background/80 rounded hover:bg-primary transition-colors">
                              <ExternalLink className="w-2.5 h-2.5" />
                            </a>
                          </div>
                        </div>
                        <h3 className="text-[10px] font-semibold truncate group-hover:text-primary transition-colors">
                          {project.title}
                        </h3>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {project.tech.map((t) => (
                            <span key={t} className="text-[7px] font-mono text-primary/80 bg-primary/10 px-1 py-0.5 rounded">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Index;

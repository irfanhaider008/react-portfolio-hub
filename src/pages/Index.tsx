import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Github, Linkedin, Mail, ExternalLink, Layers, Smartphone, Server, Database, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import projectEcommerce from "@/assets/project-ecommerce.jpg";
import projectFitness from "@/assets/project-fitness.jpg";
import projectChat from "@/assets/project-chat.jpg";

const projects = [
  { title: "E-Commerce Platform", tech: ["Next.js", "Supabase", "Stripe"], image: projectEcommerce, github: "#", live: "#" },
  { title: "Mobile Fitness App", tech: ["React Native", "Firebase"], image: projectFitness, github: "#", live: "#" },
  { title: "Real-time Chat App", tech: ["React", "Socket.io", "MongoDB"], image: projectChat, github: "#", live: "#" },
];

const skills = [
  { icon: Layers, label: "Frontend", items: "React • Next.js • TypeScript" },
  { icon: Smartphone, label: "Mobile", items: "React Native • Expo" },
  { icon: Server, label: "Backend", items: "Node.js • Express" },
  { icon: Database, label: "Database", items: "Supabase • Firebase • MongoDB" },
];

const Index = () => {
  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <Header />

      <main className="flex-1 pt-14 pb-10 px-4 lg:px-8 overflow-hidden">
        <div className="h-full grid lg:grid-cols-2 gap-4 lg:gap-6 max-w-7xl mx-auto">
          
          {/* Left Column - Hero & Skills */}
          <div className="flex flex-col gap-4">
            {/* Hero */}
            <div className="flex-1 p-4 lg:p-6 rounded-xl card-gradient border border-border relative overflow-hidden">
              <div className="absolute top-4 right-4 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
              
              <div className="relative z-10 h-full flex flex-col">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-4 h-4 text-primary" />
                  <span className="text-[10px] font-mono uppercase tracking-wider text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                    Available for Hire
                  </span>
                </div>

                <h1 className="text-2xl lg:text-3xl font-bold mb-2">
                  Hi, I'm a <span className="text-gradient">Full Stack</span> Developer
                </h1>
                
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed flex-grow">
                  Crafting scalable apps with React, React Native & modern backend tech.
                </p>

                <div className="flex gap-2">
                  <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 glow-effect text-xs">
                    <a href="#contact">Hire Me</a>
                  </Button>
                  <Button size="sm" variant="outline" className="border-border hover:border-primary/50 text-xs">
                    <a href="mailto:hello@dev.com">
                      <Mail className="w-3 h-3" />
                    </a>
                  </Button>
                </div>

                {/* Stats */}
                <div className="flex gap-6 mt-4 pt-3 border-t border-border/50">
                  <div><span className="text-lg font-bold text-primary">5+</span><span className="text-[10px] text-muted-foreground ml-1">Years</span></div>
                  <div><span className="text-lg font-bold text-primary">50+</span><span className="text-[10px] text-muted-foreground ml-1">Projects</span></div>
                  <div><span className="text-lg font-bold text-primary">30+</span><span className="text-[10px] text-muted-foreground ml-1">Clients</span></div>
                </div>
              </div>
            </div>

            {/* Skills Grid */}
            <div className="grid grid-cols-2 gap-2">
              {skills.map((skill) => (
                <div key={skill.label} className="skill-card p-3">
                  <skill.icon className="w-5 h-5 text-primary mb-1" />
                  <h3 className="text-xs font-semibold mb-0.5">{skill.label}</h3>
                  <p className="text-[10px] text-muted-foreground font-mono leading-tight">{skill.items}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Projects */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between mb-1">
              <h2 className="text-sm font-semibold">Featured Projects</h2>
              <span className="text-[10px] font-mono text-primary">Portfolio</span>
            </div>
            
            {projects.map((project) => (
              <div key={project.title} className="project-card group flex gap-3 p-2 opacity-100">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-24 h-16 lg:w-32 lg:h-20 object-cover rounded-lg flex-shrink-0"
                />
                <div className="flex-1 min-w-0 flex flex-col justify-center">
                  <h3 className="text-sm font-semibold truncate group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {project.tech.map((t) => (
                      <span key={t} className="text-[9px] font-mono text-primary/80 bg-primary/10 px-1.5 py-0.5 rounded">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-1 justify-center">
                  <a href={project.github} className="p-1.5 text-muted-foreground hover:text-primary transition-colors">
                    <Github className="w-4 h-4" />
                  </a>
                  <a href={project.live} className="p-1.5 text-muted-foreground hover:text-primary transition-colors">
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}

            {/* Contact Card */}
            <div className="mt-auto p-4 rounded-xl card-gradient border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-semibold mb-1">Let's Work Together</h3>
                  <p className="text-[10px] text-muted-foreground">Open for freelance & full-time</p>
                </div>
                <div className="flex gap-2">
                  <a href="https://github.com" className="p-2 rounded-lg bg-secondary hover:bg-primary/20 transition-colors">
                    <Github className="w-4 h-4" />
                  </a>
                  <a href="https://linkedin.com" className="p-2 rounded-lg bg-secondary hover:bg-primary/20 transition-colors">
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a href="mailto:hello@dev.com" className="p-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 glow-effect">
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Index;

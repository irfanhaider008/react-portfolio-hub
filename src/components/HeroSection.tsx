import { ArrowDown, Sparkles, Code2, Smartphone, Database } from "lucide-react";
import { Button } from "./ui/button";

export const HeroSection = () => {
  return (
    <section id="about" className="min-h-[60vh] flex flex-col justify-center relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 hero-gradient" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      
      {/* Floating Icons */}
      <div className="absolute top-1/4 right-1/4 text-primary/20 animate-float hidden lg:block">
        <Code2 className="w-16 h-16" />
      </div>
      <div className="absolute bottom-1/3 right-1/6 text-primary/15 animate-float hidden lg:block" style={{ animationDelay: '0.5s' }}>
        <Smartphone className="w-12 h-12" />
      </div>
      <div className="absolute top-1/3 left-1/6 text-primary/15 animate-float hidden lg:block" style={{ animationDelay: '1s' }}>
        <Database className="w-10 h-10" />
      </div>

      <div className="container px-6 relative z-10">
        <div className="max-w-3xl">
          {/* Tag */}
          <div className="animate-fade-up flex items-center gap-2 mb-6">
            <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
              <Sparkles className="w-4 h-4 text-primary" />
            </div>
            <span className="section-title mb-0 bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
              Available for Hire
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="animate-fade-up-delay-1 text-4xl md:text-5xl lg:text-7xl font-bold leading-tight mb-6">
            Hi, I'm a{" "}
            <span className="text-gradient relative">
              Full Stack
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 8" fill="none">
                <path d="M2 6C50 2 150 2 198 6" stroke="hsl(var(--primary))" strokeWidth="3" strokeLinecap="round" className="animate-draw" />
              </svg>
            </span>
            <br />
            Developer
          </h1>

          {/* Description */}
          <p className="animate-fade-up-delay-2 text-lg md:text-xl text-muted-foreground max-w-xl mb-8 leading-relaxed">
            Crafting <span className="text-foreground font-medium">scalable applications</span> with React, React Native, Next.js, and 
            modern backend technologies. Turning ideas into <span className="text-primary">elegant, performant code</span>.
          </p>

          {/* CTA Buttons */}
          <div className="animate-fade-up-delay-3 flex flex-wrap gap-4">
            <Button 
              asChild 
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 glow-effect font-semibold px-8 group"
            >
              <a href="#projects">
                View Projects
                <ArrowDown className="ml-2 w-4 h-4 group-hover:translate-y-1 transition-transform" />
              </a>
            </Button>
            <Button 
              asChild 
              size="lg"
              variant="outline" 
              className="border-primary/30 hover:border-primary hover:bg-primary/10 font-semibold px-8"
            >
              <a href="#contact">Get in Touch</a>
            </Button>
          </div>

          {/* Stats */}
          <div className="animate-fade-up-delay-3 flex gap-8 mt-12 pt-8 border-t border-border/50">
            <div>
              <div className="text-3xl font-bold text-gradient">5+</div>
              <div className="text-sm text-muted-foreground">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gradient">50+</div>
              <div className="text-sm text-muted-foreground">Projects Completed</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gradient">30+</div>
              <div className="text-sm text-muted-foreground">Happy Clients</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:block">
        <a href="#skills" className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group">
          <span className="text-xs font-mono">scroll down</span>
          <div className="w-6 h-10 rounded-full border-2 border-current flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-current rounded-full animate-bounce" />
          </div>
        </a>
      </div>
    </section>
  );
};

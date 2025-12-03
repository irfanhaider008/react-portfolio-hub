import { ArrowDown, Sparkles } from "lucide-react";
import { Button } from "./ui/button";

export const HeroSection = () => {
  return (
    <section id="about" className="min-h-[50vh] flex flex-col justify-center relative hero-gradient">
      <div className="container px-6">
        <div className="max-w-3xl">
          {/* Tag */}
          <div className="animate-fade-up flex items-center gap-2 mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="section-title mb-0">Full Stack Developer</span>
          </div>

          {/* Main Heading */}
          <h1 className="animate-fade-up-delay-1 text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Building{" "}
            <span className="text-gradient">modern web</span>
            <br />
            & mobile experiences
          </h1>

          {/* Description */}
          <p className="animate-fade-up-delay-2 text-lg md:text-xl text-muted-foreground max-w-xl mb-8 leading-relaxed">
            Crafting scalable applications with React, React Native, Next.js, and 
            modern backend technologies. Turning ideas into elegant, performant code.
          </p>

          {/* CTA Buttons */}
          <div className="animate-fade-up-delay-3 flex flex-wrap gap-4">
            <Button 
              asChild 
              className="bg-primary text-primary-foreground hover:bg-primary/90 glow-effect font-medium"
            >
              <a href="#projects">View Projects</a>
            </Button>
            <Button 
              asChild 
              variant="outline" 
              className="border-border hover:border-primary/50 hover:bg-secondary"
            >
              <a href="#contact">Get in Touch</a>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:block">
        <a href="#skills" className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
          <span className="text-xs font-mono">scroll</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
};

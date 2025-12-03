import { Mail, MapPin, Send } from "lucide-react";
import { Button } from "./ui/button";

export const ContactSection = () => {
  return (
    <section id="contact" className="py-16">
      <div className="container px-6">
        <div className="max-w-2xl mx-auto text-center">
          {/* Section Header */}
          <span className="section-title">Contact</span>
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Let's Work Together</h2>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            Have a project in mind or want to discuss opportunities? 
            I'm always open to new challenges and collaborations.
          </p>

          {/* Contact Info */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-8">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Mail className="w-4 h-4 text-primary" />
              <span className="font-mono text-sm">hello@developer.com</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="w-4 h-4 text-primary" />
              <span className="font-mono text-sm">Remote / Worldwide</span>
            </div>
          </div>

          {/* CTA */}
          <Button
            asChild
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 glow-effect font-medium"
          >
            <a href="mailto:hello@developer.com" className="flex items-center gap-2">
              <Send className="w-4 h-4" />
              Send Message
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

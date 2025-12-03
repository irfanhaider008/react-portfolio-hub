import { Heart } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-50 h-14 border-t border-border bg-background/80 backdrop-blur-xl">
      <div className="container h-full flex items-center justify-between px-6">
        <p className="text-sm text-muted-foreground font-mono">
          © {currentYear} <span className="text-foreground">Irfan Haider</span>
        </p>
        
        {/* <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>Built with</span>
          <Heart className="w-4 h-4 text-primary animate-pulse" />
          <span>&</span>
          <span className="text-gradient font-mono font-medium">React</span>
        </div> */}
      </div>
    </footer>
  );
};

import { ExternalLink, Github } from "lucide-react";
import projectEcommerce from "@/assets/project-ecommerce.jpg";
import projectFitness from "@/assets/project-fitness.jpg";
import projectChat from "@/assets/project-chat.jpg";

const projects = [
  {
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce solution with real-time inventory, payment integration, and admin dashboard.",
    tech: ["Next.js", "TypeScript", "Supabase", "Stripe"],
    github: "#",
    live: "#",
    image: projectEcommerce,
  },
  {
    title: "Mobile Fitness App",
    description: "Cross-platform fitness tracking app with workout plans, progress charts, and social features.",
    tech: ["React Native", "Firebase", "Node.js"],
    github: "#",
    live: "#",
    image: projectFitness,
  },
  {
    title: "Real-time Chat Application",
    description: "Scalable messaging platform with end-to-end encryption, file sharing, and group channels.",
    tech: ["React", "Node.js", "MongoDB", "Socket.io"],
    github: "#",
    live: "#",
    image: projectChat,
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20">
      <div className="container px-6">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <span className="section-title block">Portfolio</span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A selection of projects that showcase my expertise in building modern, scalable applications
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="project-card group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden rounded-t-xl">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-60" />
                
                {/* Overlay Links */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-background/50 backdrop-blur-sm">
                  <a
                    href={project.github}
                    className="p-3 rounded-full bg-card/80 text-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300 glow-effect"
                    aria-label="View source code"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href={project.live}
                    className="p-3 rounded-full bg-card/80 text-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300 glow-effect"
                    aria-label="View live project"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 text-xs font-mono rounded-full bg-primary/10 text-primary border border-primary/20"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

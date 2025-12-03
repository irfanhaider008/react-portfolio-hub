import { ExternalLink, Github, Folder } from "lucide-react";

const projects = [
  {
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce solution with real-time inventory, payment integration, and admin dashboard.",
    tech: ["Next.js", "TypeScript", "Supabase", "Stripe"],
    github: "#",
    live: "#",
  },
  {
    title: "Mobile Fitness App",
    description: "Cross-platform fitness tracking app with workout plans, progress charts, and social features.",
    tech: ["React Native", "Firebase", "Node.js"],
    github: "#",
    live: "#",
  },
  {
    title: "Real-time Chat Application",
    description: "Scalable messaging platform with end-to-end encryption, file sharing, and group channels.",
    tech: ["React", "Node.js", "MongoDB", "Socket.io"],
    github: "#",
    live: "#",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-16">
      <div className="container px-6">
        {/* Section Header */}
        <div className="mb-10">
          <span className="section-title">Portfolio</span>
          <h2 className="text-2xl md:text-3xl font-bold">Featured Projects</h2>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project) => (
            <article
              key={project.title}
              className="skill-card group flex flex-col"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <Folder className="w-10 h-10 text-primary" />
                <div className="flex items-center gap-2">
                  <a
                    href={project.github}
                    className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                    aria-label="View source code"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href={project.live}
                    className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                    aria-label="View live project"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Content */}
              <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-4 flex-grow leading-relaxed">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-mono text-primary/80"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

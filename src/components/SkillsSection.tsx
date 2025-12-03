import { Code2, Database, Layers, Server, Smartphone, Zap } from "lucide-react";

const skills = [
  {
    category: "Frontend",
    icon: Layers,
    items: ["React", "Next.js", "TypeScript"],
  },
  {
    category: "Mobile",
    icon: Smartphone,
    items: ["React Native", "Expo"],
  },
  {
    category: "Backend",
    icon: Server,
    items: ["Node.js", "Express"],
  },
  {
    category: "Database",
    icon: Database,
    items: ["Supabase", "Firebase", "MongoDB"],
  },
];

const techStack = [
  "React", "React Native", "Next.js", "TypeScript", 
  "Node.js", "Supabase", "Firebase", "MongoDB"
];

export const SkillsSection = () => {
  return (
    <section id="skills" className="py-16">
      <div className="container px-6">
        {/* Section Header */}
        <div className="mb-10">
          <span className="section-title">Tech Stack</span>
          <h2 className="text-2xl md:text-3xl font-bold">Technologies I Work With</h2>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {skills.map((skill) => (
            <div key={skill.category} className="skill-card">
              <skill.icon className="w-8 h-8 text-primary mb-3" />
              <h3 className="font-semibold mb-2">{skill.category}</h3>
              <ul className="space-y-1">
                {skill.items.map((item) => (
                  <li key={item} className="text-sm text-muted-foreground font-mono">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Tech Tags */}
        <div className="flex flex-wrap gap-2">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1.5 text-xs font-mono bg-secondary text-secondary-foreground rounded-full border border-border hover:border-primary/50 transition-colors cursor-default"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

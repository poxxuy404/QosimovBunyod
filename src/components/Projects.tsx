import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ProjectModal } from './ProjectModal';
import { ExternalLink } from 'lucide-react';

const projects = [
  {
    title: "Interactive Dashboard",
    description: "User-friendly admin panel with real-time data",
    details: "A comprehensive dashboard application featuring real-time data visualization, user management, and interactive charts. Built with React and modern UI libraries to provide an intuitive admin experience with smooth animations and responsive design.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Chart.js"],
    link: "#"
  },
  {
    title: "Responsive Web App",
    description: "Mobile-first design with interactive elements",
    details: "A fully responsive web application optimized for all devices. Features include touch-friendly interfaces, smooth transitions, and adaptive layouts. Implements progressive web app capabilities for offline functionality and app-like experience.",
    technologies: ["React", "CSS Grid", "Flexbox", "PWA"],
    link: "#"
  },
  {
    title: "Modern UX/UI Platform",
    description: "High-quality code with exceptional design",
    details: "A modern platform showcasing cutting-edge UX/UI design principles. Focuses on user experience with micro-interactions, thoughtful animations, and accessible design patterns. Built with performance and maintainability in mind.",
    technologies: ["React", "Framer Motion", "shadcn/ui", "TypeScript"],
    link: "#"
  }
];

export const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  return (
    <>
      <section id="projects" className="py-32 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-5xl md:text-6xl font-bold mb-4 glow-text">
              Projects
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore my work showcasing interactive, responsive, and modern web applications
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <Card 
                key={index}
                className="glass cursor-pointer hover:glass-strong hover:glow transition-all duration-300 group animate-slide-up"
                style={{ animationDelay: `${index * 150}ms` }}
                onClick={() => setSelectedProject(project)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                      {project.title}
                    </CardTitle>
                    <ExternalLink className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <CardDescription className="text-base">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((tech, techIndex) => (
                      <Badge 
                        key={techIndex}
                        variant="secondary"
                        className="glass text-xs"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {selectedProject && (
        <ProjectModal
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
          project={selectedProject}
        />
      )}
    </>
  );
};

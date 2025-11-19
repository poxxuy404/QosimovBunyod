import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const skills = [
  { name: "HTML5", level: 95, category: "Frontend" },
  { name: "CSS3", level: 95, category: "Frontend" },
  { name: "JavaScript", level: 90, category: "Frontend" },
  { name: "React", level: 90, category: "Framework" },
  { name: "TypeScript", level: 85, category: "Language" },
  { name: "Tailwind CSS", level: 90, category: "Styling" },
  { name: "Responsive Design", level: 95, category: "Design" },
  { name: "UX/UI Design", level: 85, category: "Design" },
];

export const Skills = () => {
  return (
    <section id="skills" className="py-32 px-6 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-5xl md:text-6xl font-bold mb-4 glow-text">
            Skills
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Technologies and tools I work with to create exceptional web experiences
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {skills.map((skill, index) => (
            <Card 
              key={index}
              className="glass hover:glass-strong transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-semibold">{skill.name}</h3>
                    <Badge variant="secondary" className="glass mt-1">
                      {skill.category}
                    </Badge>
                  </div>
                  <span className="text-2xl font-bold text-primary">
                    {skill.level}%
                  </span>
                </div>
                <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-1000 ease-out"
                    style={{ 
                      width: `${skill.level}%`,
                      animationDelay: `${index * 100 + 500}ms`
                    }}
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="glass-strong mt-12 animate-slide-up" style={{ animationDelay: '1000ms' }}>
          <CardContent className="p-8">
            <h3 className="text-2xl font-bold mb-4">Additional Expertise</h3>
            <div className="space-y-3 text-muted-foreground">
              <p>✨ Creating interactive and responsive web pages</p>
              <p>🎨 Improving UX/UI design and user experience</p>
              <p>⚡ Code optimization and developing effective projects</p>
              <p>🚀 Quick mastery of modern frontend technologies</p>
              <p>🎯 Attention to detail and pixel-perfect implementations</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

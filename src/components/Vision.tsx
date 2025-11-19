import { Card, CardContent } from '@/components/ui/card';
import { Sparkles, Rocket, Star } from 'lucide-react';

export const Vision = () => {
  return (
    <section className="py-32 px-6 bg-muted/30">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-5xl md:text-6xl font-bold mb-4 glow-text">
            Vision
          </h2>
          <p className="text-xl text-muted-foreground">
            Looking towards the future of web development
          </p>
        </div>

        <div className="space-y-6">
          <Card className="glass-strong animate-slide-up">
            <CardContent className="p-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Sparkles className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-3">Design Philosophy</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    My web projects embody the perfect harmony of technology and design. 
                    Each application is crafted to be user-friendly, interactive, and 
                    aesthetically perfect, ensuring that every user interaction is meaningful 
                    and delightful.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-strong animate-slide-up" style={{ animationDelay: '150ms' }}>
            <CardContent className="p-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Rocket className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-3">Future Goals</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    In the future, I aim to leave my mark in the IT industry by creating 
                    increasingly complex, innovative, and modern web applications. My goal 
                    is to push the boundaries of what's possible on the web while maintaining 
                    exceptional user experiences.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-strong animate-slide-up" style={{ animationDelay: '300ms' }}>
            <CardContent className="p-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Star className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-3">Commitment to Excellence</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Every project is an opportunity to innovate and excel. I'm committed to 
                    continuous learning, staying at the forefront of web technologies, and 
                    delivering solutions that not only meet requirements but exceed expectations 
                    in creativity and execution.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

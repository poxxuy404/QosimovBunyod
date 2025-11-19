import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail, Send, Github } from 'lucide-react';

export const Contact = () => {
  return (
    <section id="contact" className="py-32 px-6">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-5xl md:text-6xl font-bold mb-4 glow-text">
            Get In Touch
          </h2>
          <p className="text-xl text-muted-foreground">
            Let's collaborate and create something amazing together
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card
            className="glass cursor-pointer hover:glass-strong hover:glow transition-all duration-300 group animate-slide-up"
            onClick={() => window.open('https://mail.google.com/mail/u/0/#search/bunyodqosimov48%40gmial.com', '_blank')}
          >
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Mail className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Email</h3>
              <p className="text-sm text-muted-foreground">bunyodqosimov48@gmail.com</p>
            </CardContent>
          </Card>

          <Card
            className="glass cursor-pointer hover:glass-strong hover:glow transition-all duration-300 group animate-slide-up"
            style={{ animationDelay: '150ms' }}
            onClick={() => window.open('https://t.me/Unlucky_luck', '_blank')}
          >
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Send className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="font-semibold mb-2">Telegram</h3>
              <p className="text-sm text-muted-foreground">@Unlucky_luck</p>
            </CardContent>
          </Card>

          <Card
            className="glass cursor-pointer hover:glass-strong hover:glow transition-all duration-300 group animate-slide-up"
            style={{ animationDelay: '300ms' }}
            onClick={() => window.open('https://github.com/poxxuy404', '_blank')}
          >
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Github className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-semibold mb-2">GitHub</h3>
              <p className="text-sm text-muted-foreground">poxxuy404</p>
            </CardContent>
          </Card>
        </div>

        <Card className="glass-strong animate-slide-up" style={{ animationDelay: '450ms' }}>
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Let's Create Together</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              I'm always open to discussing new projects, creative ideas, or opportunities
              to be part of your vision. Feel free to reach out through any of the channels above.
            </p>
            <Button
              size="lg"
              className="glass-strong hover:glow"
              onClick={() => window.open('https://t.me/Unlucky_luck', '_blank')}
            >
              <Send className="mr-2 h-5 w-5" />
              Start a Conversation
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

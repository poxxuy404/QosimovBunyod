import { Github, Send, Heart } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-border/50 glass">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold mb-2 glow-text">Qosimov Bunyod</h3>
            <p className="text-muted-foreground">
              Frontend Developer • Creating Digital Experiences
            </p>
          </div>

          <div className="flex gap-4">
            <a
              href="https://github.com/poxxuy404"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 glass rounded-full flex items-center justify-center hover:glass-strong hover:scale-110 transition-all duration-300"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://t.me/Unlucky_luck"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 glass rounded-full flex items-center justify-center hover:glass-strong hover:scale-110 transition-all duration-300"
            >
              <Send className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border/50 text-center text-muted-foreground">
          <p className="flex items-center justify-center gap-2">
            Made with <Heart className="h-4 w-4 text-primary fill-primary animate-pulse" /> by Qosimov Bunyod
          </p>
          <p className="mt-2 text-sm">
            © {new Date().getFullYear()} All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

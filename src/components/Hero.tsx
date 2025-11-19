import { Github, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="max-w-4xl mx-auto text-center animate-slide-up">

        {/* Badge */}
        <div className="inline-block mb-6 px-6 py-2 rounded-full
                        bg-white/80 dark:bg-white/10 shadow-md backdrop-blur">
          <span className="text-sm font-medium text-primary">
            Frontend Developer
          </span>
        </div>

        {/* Name */}
        <h1 className="text-6xl md:text-8xl font-bold mb-6
                       text-black dark:text-white">
          Qosimov Bunyod
        </h1>

        {/* Description */}
        <p className="text-xl md:text-2xl text-black/70 dark:text-muted-foreground
                      mb-12 max-w-2xl mx-auto">
          Crafting beautiful, interactive web experiences with modern
          technologies. Where code meets creativity.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4 justify-center">

          <Button
            size="lg"
            className="bg-white/90 dark:bg-white/5 text-black dark:text-white
                       hover:bg-white shadow-md hover:shadow-lg
                       transition-all duration-300 group"
            onClick={() => scrollToSection('projects')}
          >
            View Projects
            <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="bg-white/90 dark:bg-transparent text-black dark:text-white
                       border border-black/20 dark:border-white/20
                       hover:bg-white hover:text-black transition-all duration-300"
            onClick={() => window.open('https://github.com/poxxuy404', '_blank')}
          >
            <Github className="mr-2 h-5 w-5" />
            GitHub
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="bg-white/90 dark:bg-transparent text-black dark:text-white
                       border border-black/20 dark:border-white/20
                       hover:bg-white hover:text-black transition-all duration-300"
            onClick={() => window.open('https://t.me/Unlucky_luck', '_blank')}
          >
            <Send className="mr-2 h-5 w-5" />
            Telegram
          </Button>
        </div>

        {/* Loader */}
        <div className="mt-20 animate-float">
          <div className="w-16 h-16 mx-auto rounded-full flex items-center justify-center
                          bg-white/90 dark:bg-white/10 shadow-lg backdrop-blur">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent
                            rounded-full animate-spin" />
          </div>
        </div>

      </div>
    </section>
  );
};

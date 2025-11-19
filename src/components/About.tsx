import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from '@/components/ui/button';
import { Code2, Sparkles, Target } from 'lucide-react';

export const About = () => {
  return (
    <section id="about" className="py-32 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-5xl md:text-6xl font-bold mb-4 glow-text">
            About Me
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Passionate frontend developer with expertise in modern web technologies
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Dialog>
            <DialogTrigger asChild>
              <Card className="glass cursor-pointer hover:glass-strong hover:glow transition-all duration-300 group animate-slide-up">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Code2 className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Experience</h3>
                  <p className="text-muted-foreground">
                    Several successful web projects in IT field
                  </p>
                </CardContent>
              </Card>
            </DialogTrigger>
            <DialogContent className="glass-strong border-border/30">
              <DialogHeader>
                <DialogTitle className="text-2xl glow-text">My Experience</DialogTitle>
                <DialogDescription className="text-base pt-4 space-y-4">
                  <p>
                    I have developed several successful web projects across various domains in the IT field. My experience spans from creating interactive dashboards to building responsive web applications.
                  </p>
                  <p>
                    Each project has strengthened my understanding of modern web development practices and user-centered design principles. I continuously learn and adapt to new technologies to deliver the best solutions.
                  </p>
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger asChild>
              <Card className="glass cursor-pointer hover:glass-strong hover:glow transition-all duration-300 group animate-slide-up" style={{ animationDelay: '150ms' }}>
                <CardContent className="pt-6">
                  <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Sparkles className="h-6 w-6 text-secondary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Approach</h3>
                  <p className="text-muted-foreground">
                    Quality, creativity, and user experience focused
                  </p>
                </CardContent>
              </Card>
            </DialogTrigger>
            <DialogContent className="glass-strong border-border/30">
              <DialogHeader>
                <DialogTitle className="text-2xl glow-text">My Approach</DialogTitle>
                <DialogDescription className="text-base pt-4 space-y-4">
                  <p>
                    I prioritize three key elements in every project: quality, creativity, and user experience. These principles guide my development process from concept to deployment.
                  </p>
                  <p>
                    By combining modern technologies with thoughtful design, I create applications that are not only functional but also delightful to use. Each line of code is written with maintainability and scalability in mind.
                  </p>
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger asChild>
              <Card className="glass cursor-pointer hover:glass-strong hover:glow transition-all duration-300 group animate-slide-up" style={{ animationDelay: '300ms' }}>
                <CardContent className="pt-6">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Target className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Goal</h3>
                  <p className="text-muted-foreground">
                    Create innovative and memorable web applications
                  </p>
                </CardContent>
              </Card>
            </DialogTrigger>
            <DialogContent className="glass-strong border-border/30">
              <DialogHeader>
                <DialogTitle className="text-2xl glow-text">My Goal</DialogTitle>
                <DialogDescription className="text-base pt-4 space-y-4">
                  <p>
                    My goal is to create user-friendly, innovative, and memorable web applications that make a lasting impact. I believe technology and aesthetics should work in harmony.
                  </p>
                  <p>
                    Looking forward, I aim to leave my mark in the IT industry by creating increasingly complex, innovative, and modern web applications that push the boundaries of what's possible on the web.
                  </p>
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>
        </div>

        <Card className="glass-strong animate-slide-up" style={{ animationDelay: '450ms' }}>
          <CardContent className="p-8">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I am Qosimov Bunyod, an experienced Frontend developer with in-depth knowledge of 
              HTML, CSS, JavaScript, and React. I apply modern web technologies in practice and 
              strive to combine technology with aesthetics in each project. My vision is to create 
              web projects that are user-friendly, interactive, and aesthetically perfect.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

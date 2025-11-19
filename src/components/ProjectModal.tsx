import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: {
    title: string;
    description: string;
    details: string;
    technologies: string[];
    link?: string;
  };
}

export const ProjectModal = ({ isOpen, onClose, project }: ProjectModalProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="glass-strong border-border/30 max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold glow-text">
            {project.title}
          </DialogTitle>
          <DialogDescription className="text-lg text-muted-foreground pt-2">
            {project.description}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div>
            <h4 className="font-semibold text-lg mb-3">Project Details</h4>
            <p className="text-muted-foreground leading-relaxed">
              {project.details}
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-3">Technologies Used</h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech, index) => (
                <Badge 
                  key={index}
                  variant="secondary"
                  className="glass px-4 py-1.5"
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          {project.link && (
            <Button 
              className="w-full glass-strong hover:glow"
              onClick={() => window.open(project.link, '_blank')}
            >
              <ExternalLink className="mr-2 h-4 w-4" />
              View Project
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

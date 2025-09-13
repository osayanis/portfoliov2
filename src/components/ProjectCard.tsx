import { motion } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ExternalLink, Github } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  image: string;
  demoUrl?: string | null;
  githubUrl?: string | null;
  index: number;
}

export function ProjectCard({ 
  title, 
  description, 
  technologies, 
  image, 
  demoUrl, 
  githubUrl, 
  index 
}: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.2, duration: 0.6 }}
      whileHover={{ y: -10 }}
      viewport={{ once: true }}
      className="group"
    >
      <Card className="overflow-hidden h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/50">
        <div className="relative overflow-hidden">
          <motion.div
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.3 }}
          >
            <ImageWithFallback
              src={image}
              alt={title}
              className="w-full h-48 object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          <motion.div 
            className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100"
            initial={{ y: -20 }}
            whileHover={{ y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {githubUrl && (
              <Button 
                size="sm" 
                variant="secondary" 
                className="bg-black/50 hover:bg-black/70"
                onClick={() => window.open(githubUrl, '_blank')}
              >
                <Github className="w-4 h-4" />
              </Button>
            )}
            {demoUrl && (
              <Button 
                size="sm" 
                variant="secondary" 
                className="bg-black/50 hover:bg-black/70"
                onClick={() => window.open(demoUrl, '_blank')}
              >
                <ExternalLink className="w-4 h-4" />
              </Button>
            )}
          </motion.div>
        </div>
        
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>{title}</span>
            <motion.span
              className="text-2xl"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              🚀
            </motion.span>
          </CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        
        <CardContent>
          <div className="flex flex-wrap gap-2 mb-4">
            {technologies.map((tech, techIndex) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: (index * 0.2) + (techIndex * 0.1), duration: 0.3 }}
                viewport={{ once: true }}
              >
                <Badge variant="outline" className="hover:bg-primary hover:text-primary-foreground transition-colors">
                  {tech}
                </Badge>
              </motion.div>
            ))}
          </div>
          
          <div className="flex gap-2">
            {githubUrl && (
              <Button 
                variant="outline" 
                size="sm" 
                className="flex-1"
                onClick={() => window.open(githubUrl, '_blank')}
              >
                <Github className="w-4 h-4 mr-2" />
                Code
              </Button>
            )}
            {demoUrl && (
              <Button 
                size="sm" 
                className="flex-1"
                onClick={() => window.open(demoUrl, '_blank')}
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Demo
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
import { motion } from 'motion/react';
import { Badge } from './ui/badge';

interface SkillCardProps {
  title: string;
  skills: string[];
  icon: string;
  color: string;
  index: number;
}

export function SkillCard({ title, skills, icon, color, index }: SkillCardProps) {
  return (
    <motion.div
      className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-all duration-300 group"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -5, scale: 1.02 }}
      viewport={{ once: true }}
    >
      <div className="flex items-center gap-3 mb-4">
        <motion.div
          className={`text-2xl p-2 rounded-lg ${color}`}
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.5 }}
        >
          {icon}
        </motion.div>
        <h3 className="text-lg font-semibold">{title}</h3>
      </div>
      
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, skillIndex) => (
          <motion.div
            key={skill}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: (index * 0.1) + (skillIndex * 0.05), duration: 0.3 }}
            viewport={{ once: true }}
          >
            <Badge 
              variant="secondary" 
              className="hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
            >
              {skill}
            </Badge>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
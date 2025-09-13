import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Button } from './components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { ParticleBackground } from './components/ParticleBackground';
import { Console } from './components/Console';
import { Navigation } from './components/Navigation';
import { SkillCard } from './components/SkillCard';
import { ProjectCard } from './components/ProjectCard';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Download, 
  Code, 
  Palette, 
  Database, 
  Smartphone,
  Heart,
  Coffee,
  Zap
} from 'lucide-react';

export default function App() {
  // Force dark mode only
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  const skills = [
    {
      title: "Frontend",
      icon: "🎨",
      color: "bg-blue-500/20 text-blue-400",
      skills: ["React", "TypeScript", "Tailwind CSS", "Next.js", "Vite", "Motion"]
    },
    {
      title: "Backend",
      icon: "⚙️",
      color: "bg-green-500/20 text-green-400",
      skills: ["Node.js", "Express", "PostgreSQL", "MongoDB", "REST APIs", "GraphQL"]
    },
    {
      title: "Outils & DevOps",
      icon: "🛠️",
      color: "bg-purple-500/20 text-purple-400",
      skills: ["Git", "Docker", "Vercel", "Netlify", "Firebase", "AWS"]
    },
    {
      title: "Design & UX",
      icon: "🎭",
      color: "bg-pink-500/20 text-pink-400",
      skills: ["Figma", "Adobe XD", "Photoshop", "UI/UX Design", "Prototyping"]
    }
  ];

  const projects = [
    {
      title: "Site du Lycée Banville",
      description: "Site web officiel du Lycée Banville à Moulins. Interface moderne et responsive avec système de gestion de contenu pour les actualités, événements et informations scolaires.",
      technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Strapi"],
      image: "https://images.unsplash.com/photo-1588862107138-db74ff61a375?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVuY2glMjBzY2hvb2wlMjBidWlsZGluZyUyMGVkdWNhdGlvbnxlbnwxfHx8fDE3NTc3MTg1NDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      githubUrl: "https://github.com/osayanis/sitelyceebanville",
      demoUrl: null
    },
    {
      title: "Site pour la spécialité NSI",
      description: "Site web éducatif pour la spécialité NSI (Numérique et Sciences Informatiques) du Lycée Banville. Ressources pédagogiques, exercices interactifs et contenus de cours pour les élèves.",
      technologies: ["HTML", "CSS", "JavaScript", "Python", "Flask"],
      image: "https://images.unsplash.com/photo-1703969083653-da62f9ea70af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMHNjaWVuY2UlMjBwcm9ncmFtbWluZyUyMGVkdWNhdGlvbnxlbnwxfHx8fDE3NTc3MTk0NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      githubUrl: "https://github.com/osayanis/Site-pour-Mr-Hamon",
      demoUrl: null
    },
    {
      title: "Serveur Minecraft Papaguena",
      description: "Site web du serveur Minecraft Papaguena, un serveur survie moddé. Interface gaming avec classements des joueurs, boutique en ligne et système de vote intégré.",
      technologies: ["React", "Node.js", "MySQL", "Socket.io", "Minecraft API"],
      image: "https://i.ibb.co/Z1LnNZ4h/papaguena.png",
      githubUrl: null,
      demoUrl: "https://papaguena.com/"
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-x-hidden">
      <ParticleBackground />
      <Navigation />

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative">
        <div className="container mx-auto px-4 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                <h1 className="text-4xl md:text-6xl font-bold mb-4">
                  Salut ! Je suis{' '}
                  <motion.span
                    className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    Yanis
                  </motion.span>
                  <motion.span
                    className="inline-block ml-2"
                    animate={{ rotate: [0, 14, -8, 14, -4, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2, delay: 1 }}
                  >
                    👋
                  </motion.span>
                </h1>
                <h2 className="text-xl md:text-2xl text-muted-foreground mb-6">
                  Développeur Full-Stack passionné de{' '}
                  <motion.span
                    className="text-primary font-semibold"
                    whileHover={{ scale: 1.1 }}
                  >
                    18 ans
                  </motion.span>
                </h2>
              </motion.div>
              
              <motion.p
                className="text-lg text-muted-foreground max-w-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                Je crée des expériences web modernes et interactives. 
                Passionné par le code propre, les animations fluides et 
                l'innovation technologique. ✨
              </motion.p>

              <motion.div
                className="flex flex-wrap gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
              >
                <Button size="lg" className="group" onClick={() => window.open('mailto:yanisb03@icloud.com')}>
                  <Mail className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                  Contactez-moi
                </Button>
                <Button variant="outline" size="lg" className="group">
                  <Download className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                  CV
                </Button>
              </motion.div>

              <motion.div
                className="flex gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
              >
                {[
                  { icon: Github, href: "https://github.com/osayanis", color: "hover:text-gray-300" },
                  { icon: Linkedin, href: "https://linkedin.com/in/yansb", color: "hover:text-blue-400" },
                  { icon: Mail, href: "mailto:yanisb03@icloud.com", color: "hover:text-red-400" }
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    className={`text-muted-foreground ${social.color} transition-colors`}
                    whileHover={{ scale: 1.2, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <social.icon className="w-6 h-6" />
                  </motion.a>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <Console />
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              À propos de moi{' '}
              <motion.span
                className="inline-block"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                🚀
              </motion.span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Développeur passionné depuis mes 15 ans, toujours en quête d'apprentissage
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <motion.div
                className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg blur opacity-20"
                animate={{ rotate: [0, 1, -1, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
              />
              <ImageWithFallback
                src="https://i.ibb.co/ZR7DXL0W/IMG-0298-1.jpg"
                alt="Yanis - Développeur"
                className="relative rounded-lg w-full h-96 object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="space-y-4">
                <p className="text-lg">
                  <motion.span
                    className="inline-block mr-2"
                    whileHover={{ scale: 1.2 }}
                  >
                    💡
                  </motion.span>
                  Passionné par le développement web depuis mes 15 ans, 
                  j'ai découvert l'univers du code et n'ai jamais cessé d'apprendre.
                </p>
                <p className="text-lg">
                  <motion.span
                    className="inline-block mr-2"
                    whileHover={{ scale: 1.2 }}
                  >
                    🎯
                  </motion.span>
                  Spécialisé dans les technologies modernes comme React, TypeScript 
                  et Node.js, je crée des applications performantes et esthétiques.
                </p>
                <p className="text-lg">
                  <motion.span
                    className="inline-block mr-2"
                    whileHover={{ scale: 1.2 }}
                  >
                    🌟
                  </motion.span>
                  Toujours à la recherche de nouveaux défis et d'opportunités 
                  pour faire grandir mes compétences !
                </p>
              </div>

              <div className="flex flex-wrap gap-4 pt-4">
                {[
                  { icon: Heart, text: "Passionné", color: "text-red-500" },
                  { icon: Coffee, text: "Motivé", color: "text-orange-500" },
                  { icon: Zap, text: "Créatif", color: "text-yellow-500" }
                ].map((trait, index) => (
                  <motion.div
                    key={trait.text}
                    className="flex items-center gap-2 bg-accent px-4 py-2 rounded-full"
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    whileHover={{ scale: 1.05 }}
                    viewport={{ once: true }}
                  >
                    <trait.icon className={`w-4 h-4 ${trait.color}`} />
                    <span className="font-medium">{trait.text}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-muted/30 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Mes Compétences{' '}
              <motion.span
                className="inline-block"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                ⚡
              </motion.span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Technologies et outils que j'utilise pour créer des expériences exceptionnelles
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <SkillCard key={skill.title} {...skill} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Mes Projets{' '}
              <motion.span
                className="inline-block"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                🛠️
              </motion.span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Découvrez quelques-unes de mes réalisations récentes
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={project.title} {...project} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-muted/30 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Restons en contact{' '}
              <motion.span
                className="inline-block"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                📧
              </motion.span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Une idée de projet ? Une opportunité ? N'hésitez pas à me contacter !
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <Card className="overflow-hidden">
              <CardHeader className="text-center bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                <CardTitle className="text-2xl">Travaillons ensemble !</CardTitle>
                <CardDescription className="text-blue-100">
                  Je suis toujours ouvert à de nouveaux projets passionnants
                </CardDescription>
              </CardHeader>
              <CardContent className="p-8">
                <div className="grid md:grid-cols-3 gap-6 text-center">
                  {[
                    { 
                      icon: Mail, 
                      title: "Email", 
                      value: "yanisb03@icloud.com",
                      href: "mailto:yanisb03@icloud.com",
                      color: "text-red-400"
                    },
                    { 
                      icon: Github, 
                      title: "GitHub", 
                      value: "@osayanis",
                      href: "https://github.com/osayanis",
                      color: "text-gray-300"
                    },
                    { 
                      icon: Linkedin, 
                      title: "LinkedIn", 
                      value: "yansb",
                      href: "https://linkedin.com/in/yansb",
                      color: "text-blue-400"
                    }
                  ].map((contact, index) => (
                    <motion.a
                      key={contact.title}
                      href={contact.href}
                      target={contact.href.startsWith('http') ? '_blank' : undefined}
                      rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="space-y-2 block"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.5 }}
                      whileHover={{ scale: 1.05 }}
                      viewport={{ once: true }}
                    >
                      <motion.div
                        className={`w-12 h-12 ${contact.color} bg-accent rounded-full flex items-center justify-center mx-auto`}
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                      >
                        <contact.icon className="w-6 h-6" />
                      </motion.div>
                      <h4 className="font-semibold">{contact.title}</h4>
                      <p className="text-sm text-muted-foreground">{contact.value}</p>
                    </motion.a>
                  ))}
                </div>

                <motion.div
                  className="text-center mt-8"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  <Button size="lg" className="group" onClick={() => window.open('mailto:yanisb03@icloud.com')}>
                    <Mail className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                    Envoyer un message
                  </Button>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center border-t border-border">
        <div className="container mx-auto px-4">
          <motion.p
            className="text-muted-foreground"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            © 2025 Yanis.dev - Fait avec{' '}
            <motion.span
              className="text-red-500 inline-block"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              ❤️
            </motion.span>
            {' '}et beaucoup de{' '}
            <motion.span
              className="inline-block"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              ☕
            </motion.span>
          </motion.p>
        </div>
      </footer>
    </div>
  );
}
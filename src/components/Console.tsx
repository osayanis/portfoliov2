import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

interface ConsoleProps {
  messages?: string[];
  className?: string;
}

export function Console({ messages = [], className = "" }: ConsoleProps) {
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const defaultMessages = [
    '> Hello! Je suis Yanis 👋',
    '> Développeur passionné depuis mes 15 ans',
    '> Lycéen en Terminale au Lycée Banville 🎓',
    '> Spécialisé en React, TypeScript et Node.js',
    '> GitHub: @osayanis | Email: yanisb03@icloud.com',
    '> 💡 Créateur du site du lycée Banville',
    '> 🎮 Développeur du site Papaguena Minecraft',
    '> 📚 Site éducatif pour la spécialité NSI',
    '> 🚀 Passionné par les nouvelles technologies',
    '> ⚡ Toujours prêt pour de nouveaux défis!',
    '> ✨ Fan d\'animations et d\'interfaces fluides',
    '> 🎯 Objectif: devenir ingénieur logiciel',
    '> 💻 Codage depuis 3 ans déjà!',
    '> 🌟 Créons quelque chose d\'incroyable ensemble',
    '> 🔥 Type "help" pour découvrir mes skills...',
    '> 💼 Ouvert aux opportunités et stages!'
  ];

  const allMessages = messages.length > 0 ? messages : defaultMessages;

  useEffect(() => {
    if (currentMessageIndex >= allMessages.length) {
      setCurrentMessageIndex(0);
    }

    setIsTyping(true);
    setDisplayedText('');
    
    const currentMessage = allMessages[currentMessageIndex];
    let charIndex = 0;

    const typeInterval = setInterval(() => {
      if (charIndex < currentMessage.length) {
        setDisplayedText(currentMessage.slice(0, charIndex + 1));
        charIndex++;
      } else {
        setIsTyping(false);
        clearInterval(typeInterval);
        
        setTimeout(() => {
          setCurrentMessageIndex((prev) => (prev + 1) % allMessages.length);
        }, 3000);
      }
    }, 60);

    return () => clearInterval(typeInterval);
  }, [currentMessageIndex, allMessages]);

  return (
    <motion.div 
      className={`bg-black text-green-400 p-6 rounded-lg border border-green-400/30 shadow-2xl ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center gap-2 mb-4">
        <div className="flex gap-1">
          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
        </div>
        <span className="text-sm opacity-60">terminal.yanis.dev</span>
      </div>
      
      <div className="space-y-2 min-h-[140px]">
        <div className="text-green-300 text-sm opacity-80">
          Last login: Fri Sep 12 15:42:03 on ttys000
        </div>
        <div className="text-green-300">
          yanis@portfolio:~$ ./show_info.sh
        </div>
        <div className="flex items-center">
          <span className="font-mono text-sm">{displayedText}</span>
          {isTyping && (
            <motion.span 
              className="ml-1 w-2 h-5 bg-green-400"
              animate={{ opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 1 }}
            />
          )}
        </div>
        
        <div className="flex items-center mt-4">
          <span className="text-green-300">yanis@portfolio:~$ </span>
          <motion.span 
            className="ml-1 w-2 h-5 bg-green-400"
            animate={{ opacity: [0, 1, 0] }}
            transition={{ repeat: Infinity, duration: 1 }}
          />
        </div>
        
        <div className="text-xs text-green-300/60 mt-3">
          💡 Tip: Naviguez avec les sections ci-dessus pour explorer mon portfolio!
        </div>
      </div>
    </motion.div>
  );
}
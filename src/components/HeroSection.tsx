import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Play } from 'lucide-react';

const HeroSection = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden transition-colors duration-500">
      {/* Dark Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-deep-navy via-soft-charcoal to-deep-navy dark:from-dark-bg dark:via-dark-surface dark:to-dark-card opacity-95" />
      
      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-16 items-center w-full">
        {/* Left Side - Text Content */}
        <div className="text-left">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 leading-tight"
          >
            Crafting Impactful stories with{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pastel-pink to-pastel-purple">
              MOtion
            </span>{' '}
            &{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pastel-blue to-pastel-green">
              strategy
            </span>.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-300 mb-12 font-sans"
          >
            Portfolio of motion designer, editor, VIBE marketing
          </motion.p>
          
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToSection('motion-work')}
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-pastel-purple to-pastel-blue text-white font-semibold text-lg rounded-full hover:from-pastel-blue hover:to-pastel-purple transition-all duration-300 shadow-lg"
          >
            <Play className="w-5 h-5 mr-2" />
            Watch My Work
          </motion.button>
        </div>

        {/* Right Side - Vimeo Video */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="relative"
          >
            {/* Vimeo Video Embed Container */}
            <div className="w-full h-[450px] rounded-2xl overflow-hidden shadow-2xl border border-white/20 bg-black/20">
              <iframe
                src="https://player.vimeo.com/video/1098280813?autoplay=1&muted=1&loop=1&background=1"
                title="Vimeo video player"
                frameBorder="0"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </div>
            
            {/* Video Caption */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="text-center text-white/70 font-sans italic text-lg mt-4"
            >
              "Your Brand Deserves Motion That Moves Markets"
            </motion.p>
            
            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-8 h-8 bg-pastel-pink rounded-full opacity-60 animate-pulse"></div>
            <div className="absolute -bottom-8 -left-4 w-6 h-6 bg-pastel-blue rounded-full opacity-40 animate-pulse delay-1000"></div>
          </motion.div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="cursor-pointer"
          onClick={() => scrollToSection('about')}
        >
          <ChevronDown className="w-6 h-6 text-white/60" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
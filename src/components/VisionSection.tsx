import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Sparkles, ArrowRight, Zap, TrendingUp, Target, Flame } from 'lucide-react';

const VisionSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.3 });

  const valuePillars = [
    {
      icon: Zap,
      title: "AI-Powered Creativity",
      description: "Augmenting human imagination with intelligent tools"
    },
    {
      icon: TrendingUp,
      title: "Scalable Impact",
      description: "Systems that grow, adapt, and amplify results"
    },
    {
      icon: Target,
      title: "Emotion-Driven Design",
      description: "From interfaces to videos, crafting experiences people actually feel"
    },
    {
      icon: Flame,
      title: "Vibe Marketing",
      description: "Storytelling that sticks, visuals that vibe, and messages that move"
    }
  ];

  return (
    <section className="py-32 bg-gradient-to-br from-deep-navy via-soft-charcoal to-deep-navy dark:from-dark-bg dark:via-dark-surface dark:to-dark-card relative overflow-hidden transition-colors duration-500">
      {/* Parallax Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-20 left-20 w-32 h-32 bg-white/5 dark:bg-white/3 rounded-full backdrop-blur-sm"
        />
        <motion.div
          animate={{
            y: [0, 30, 0],
            rotate: [0, -5, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute bottom-20 right-20 w-48 h-48 bg-white/3 dark:bg-white/2 rounded-2xl backdrop-blur-sm"
        />
        <motion.div
          animate={{
            x: [0, 20, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4
          }}
          className="absolute top-1/2 left-1/4 w-24 h-24 bg-white/4 dark:bg-white/2 rounded-full backdrop-blur-sm"
        />
      </div>

      <div className="max-w-6xl mx-auto px-8 text-center relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
        >
          {/* Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2, type: "spring", stiffness: 200 }}
            className="inline-flex items-center justify-center w-20 h-20 bg-white/10 dark:bg-white/5 backdrop-blur-sm rounded-full border border-white/20 dark:border-white/10 mb-8"
          >
            <Sparkles className="w-10 h-10 text-white" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-5xl md:text-6xl font-serif font-bold text-white mb-8 leading-tight"
          >
            This Is Just the Beginning
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-white/90 font-sans leading-relaxed mb-16 max-w-4xl mx-auto"
          >
            I serve beyond design - a vision that blends SaaS, UI/UX, video 
            motion graphics, and vibe marketing. It's not just about products — it's 
            about the emotions we spark, the stories we shape, and the connections we 
            create through thoughtful technology and premium design.
          </motion.p>

          {/* Value Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
          >
            {valuePillars.map((pillar, index) => {
              const IconComponent = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.6 + index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="text-center group"
                >
                  <motion.div
                    animate={{ 
                      rotate: [0, 5, -5, 0],
                      scale: [1, 1.05, 1]
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: index * 0.5
                    }}
                    className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-pastel-purple/20 to-pastel-blue/20 dark:from-pastel-pink/10 dark:to-pastel-purple/10 backdrop-blur-sm rounded-2xl border border-white/20 dark:border-white/10 mb-6 group-hover:border-white/40 transition-all duration-300"
                  >
                    <IconComponent className="w-8 h-8 text-white group-hover:text-pastel-pink transition-colors duration-300" />
                  </motion.div>
                  <h3 className="text-lg font-bold text-white mb-3 font-sans group-hover:text-pastel-blue transition-colors duration-300">
                    {pillar.title}
                  </h3>
                  <p className="text-white/70 text-sm leading-relaxed">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-white/80 font-sans italic text-xl md:text-2xl leading-relaxed max-w-3xl mx-auto"
          >
            "The future belongs to those who can blend bold design, clear strategy, and AI with emotion."
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default VisionSection;
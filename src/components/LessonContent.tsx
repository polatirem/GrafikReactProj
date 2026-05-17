import React from 'react';
import { motion } from 'framer-motion';

interface LessonContentProps {
  id: string;
  title: string;
  description: React.ReactNode;
  icon: React.ReactNode;
  isReversed?: boolean;
  children?: React.ReactNode;
}

export const LessonContent: React.FC<LessonContentProps> = ({ 
  id, 
  title, 
  description, 
  icon, 
  isReversed = false,
  children 
}) => {
  return (
    <section id={id} className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className={`flex flex-col lg:flex-row items-center gap-12 ${isReversed ? 'lg:flex-row-reverse' : ''}`}>
          
          <motion.div 
            className="flex-1"
            initial={{ opacity: 0, x: isReversed ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white shadow-xl shadow-primary/10 text-primary mb-6 animate-float">
              {icon}
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">{title}</h2>
            <div className="text-lg text-slate-600 space-y-4 leading-relaxed">
              {description}
            </div>
          </motion.div>

          <motion.div 
            className="flex-1 w-full"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {children}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

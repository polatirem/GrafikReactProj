import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-20 pb-32 overflow-hidden">
      {/* Background blobs for fun design */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-3xl animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-secondary/20 blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-[20%] right-[20%] w-[30%] h-[30%] rounded-full bg-accent/20 blur-3xl animate-pulse delay-700"></div>
      </div>

      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-12">
        
        {/* Left Content Area */}
        <motion.div 
          className="flex-1 text-center md:text-left"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div 
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-primary/20 shadow-sm text-primary font-medium mb-6"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Rocket className="w-4 h-4" />
            <span>Modern Web Geliştirme</span>
          </motion.div>
          
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6 leading-tight">
            React ile <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Sihirli</span> Arayüzler Yarat
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-2xl mx-auto md:mx-0">
            Bileşen tabanlı yapı, state yönetimi ve props mantığını eğlenceli ve interaktif bir şekilde öğren. React dünyasına ilk adımını at!
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
            <motion.a 
              href="#learning-journey"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-primary text-white font-bold rounded-full shadow-lg shadow-primary/30 flex items-center gap-2 hover:bg-primary-dark transition-colors"
            >
              Hemen Öğren
              <ArrowRight className="w-5 h-5" />
            </motion.a>
          </div>
        </motion.div>

        {/* Right Mascot Area */}
        <motion.div 
          className="flex-1 flex justify-center items-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            <motion.img 
              src="/mascot.png" 
              alt="Sevimli React Maskotu" 
              className="w-full h-full object-contain drop-shadow-2xl animate-float relative z-10"
            />
            {/* Mascot background decoration */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-white/50 rounded-full blur-2xl -z-0"></div>
          </div>
        </motion.div>
        
      </div>
    </section>
  );
};

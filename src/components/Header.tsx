import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Code2 } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/80 border-b border-purple-100 shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <motion.div 
          className="flex items-center gap-2 cursor-pointer"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          <div className="bg-primary p-2 rounded-xl">
            <Code2 className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            ReactMacerası
          </h1>
        </motion.div>

        <nav className="hidden md:flex items-center gap-6">
          <NavLink href="#nedir">React Nedir?</NavLink>
          <NavLink href="#bilesenler">Bileşenler</NavLink>
          <NavLink href="#props">Props</NavLink>
          <NavLink href="#state">State</NavLink>
        </nav>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-accent text-accent-dark font-bold px-4 py-2 rounded-full flex items-center gap-2 shadow-sm border border-accent-dark/20"
        >
          <Sparkles className="w-4 h-4" />
          <span className="hidden sm:inline">Başla</span>
        </motion.button>
      </div>
    </header>
  );
};

const NavLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <a 
    href={href} 
    className="text-slate-600 hover:text-primary font-medium transition-colors duration-200 relative group"
  >
    {children}
    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
  </a>
);

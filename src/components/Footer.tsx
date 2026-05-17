import React from 'react';
import { Heart, Globe } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 mt-20 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-accent"></div>
      
      <div className="container mx-auto px-4 flex flex-col items-center">
        <div className="mb-6 flex items-center justify-center gap-2">
          <span className="font-bold text-xl text-white">ReactMacerası</span>
          <span className="text-sm bg-primary/20 text-primary-light px-2 py-1 rounded-md border border-primary/30">v1.0</span>
        </div>
        
        <p className="text-center max-w-md mb-8 text-slate-400">
          Bu platform, modern React ve TypeScript yeteneklerini öğretmek amacıyla sevgiyle geliştirilmiştir. 
        </p>

        <div className="flex gap-4 mb-8">
          <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-slate-700 hover:text-white transition-colors">
            <Globe className="w-5 h-5" />
          </a>
        </div>

        <div className="text-sm flex items-center gap-1">
          <span>Tasarlandı ve kodlandı</span>
          <Heart className="w-4 h-4 text-red-500 animate-pulse inline" />
          <span>React ile</span>
        </div>
      </div>
    </footer>
  );
};

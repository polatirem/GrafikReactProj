import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Zap, ArrowLeft } from 'lucide-react';
import type { UserState } from '../../types';

interface TopBarProps {
  userState: UserState;
  onBack?: () => void;
  title?: string;
  showBack?: boolean;
}

export const TopBar: React.FC<TopBarProps> = ({ userState, onBack, title, showBack = false }) => {
  return (
    <div className="sticky top-0 z-50 w-full bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-4 w-1/3">
        {showBack && (
          <button 
            onClick={onBack}
            className="p-2 text-slate-400 hover:text-slate-600 transition-colors rounded-full hover:bg-slate-100"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
        )}
      </div>

      <div className="w-1/3 text-center">
        {title && <h2 className="font-bold text-slate-700">{title}</h2>}
      </div>

      <div className="flex items-center justify-end gap-4 w-1/3">
        {/* XP Status */}
        <motion.div 
          className="flex items-center gap-1.5 font-bold text-yellow-500"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          key={userState.xp}
        >
          <Zap className="w-6 h-6 fill-yellow-500" />
          <span>{userState.xp}</span>
        </motion.div>

        {/* Hearts Status */}
        <motion.div 
          className="flex items-center gap-1.5 font-bold text-red-500"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          key={userState.hearts}
        >
          <Heart className="w-6 h-6 fill-red-500 text-red-500" />
          <span>{userState.hearts}</span>
        </motion.div>
      </div>
    </div>
  );
};

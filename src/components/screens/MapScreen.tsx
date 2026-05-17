import React from 'react';
import { motion } from 'framer-motion';
import { Star, Check, Lock, Flame, Trophy, Zap } from 'lucide-react';
import { GAME_LEVELS } from '../../data/gameData';
import type { GameLevel } from '../../data/gameData';

interface MapScreenProps {
  unlockedLevels: number;
  onSelectLevel: (levelId: number) => void;
}

const colorMap: Record<string, { bg: string; shadow: string; ring: string; completed: string; completedShadow: string }> = {
  pink:    { bg: 'bg-pink-500',    shadow: 'shadow-[0_6px_0_#be185d]',   ring: 'ring-pink-300',    completed: 'bg-fuchsia-400',  completedShadow: 'shadow-[0_6px_0_#a21caf]' },
  fuchsia: { bg: 'bg-fuchsia-500', shadow: 'shadow-[0_6px_0_#a21caf]',   ring: 'ring-fuchsia-300', completed: 'bg-fuchsia-400',  completedShadow: 'shadow-[0_6px_0_#a21caf]' },
  rose:    { bg: 'bg-rose-500',    shadow: 'shadow-[0_6px_0_#be123c]',   ring: 'ring-rose-300',    completed: 'bg-fuchsia-400',  completedShadow: 'shadow-[0_6px_0_#a21caf]' },
};

export const MapScreen: React.FC<MapScreenProps> = ({ unlockedLevels, onSelectLevel }) => {
  const totalLevels = GAME_LEVELS.length;
  const completedCount = Math.max(0, unlockedLevels - 1);

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-fuchsia-50 to-rose-50 pt-20 pb-32 flex flex-col items-center">

      {/* Header Stats Bar */}
      <div className="flex gap-4 mb-10 px-4">
        <div className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-2xl shadow-md border border-pink-100">
          <Trophy className="w-5 h-5 text-amber-500" />
          <span className="font-black text-slate-700">{completedCount}/{totalLevels} Tamamlandı</span>
        </div>
        <div className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-2xl shadow-md border border-pink-100">
          <Flame className="w-5 h-5 text-orange-500" />
          <span className="font-black text-slate-700">Seri: {completedCount} Gün</span>
        </div>
      </div>

      {/* Level Map */}
      <div className="w-full max-w-sm px-4 flex flex-col gap-10 relative">

        {/* Vertical connector line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-pink-200 via-fuchsia-200 to-rose-200 -z-10 rounded-full" />

        {GAME_LEVELS.map((level: GameLevel) => {
          const isUnlocked = level.id <= unlockedLevels;
          const isCompleted = level.id < unlockedLevels;
          const isCurrent = level.id === unlockedLevels;
          const colors = colorMap[level.color] ?? colorMap.pink;

          const alignClass =
            level.position === 'left'   ? 'self-start ml-4' :
            level.position === 'right'  ? 'self-end mr-4' : 'self-center';

          let btnCls = 'bg-slate-200 shadow-[0_6px_0_#cbd5e1] text-slate-400';
          if (isCompleted) btnCls = `${colors.completed} ${colors.completedShadow} text-white`;
          if (isCurrent)   btnCls = `${colors.bg} ${colors.shadow} text-white`;

          return (
            <div key={level.id} className={`relative flex flex-col items-center ${alignClass}`}>

              {/* Tooltip for current */}
              {isCurrent && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute -top-14 bg-white px-4 py-2 rounded-2xl font-black text-pink-700 shadow-lg whitespace-nowrap z-20 border-2 border-pink-100 text-sm"
                >
                  <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45 border-r-2 border-b-2 border-pink-100" />
                  🎯 Şu An Burada!
                </motion.div>
              )}

              {/* Level Icon Button */}
              <motion.button
                whileHover={isUnlocked ? { scale: 1.08, y: -2 } : {}}
                whileTap={isUnlocked ? { scale: 0.94, y: 3, boxShadow: '0 2px 0 transparent' } : {}}
                onClick={() => isUnlocked && onSelectLevel(level.id)}
                className={`relative w-24 h-24 rounded-full flex flex-col items-center justify-center transition-all ${btnCls} ${isCurrent ? `ring-4 ring-offset-4 ${colors.ring}` : ''} ${!isUnlocked ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}`}
              >
                <div className="absolute inset-2 rounded-full border-t-4 border-white/20" />
                <span className="text-2xl mb-0.5">{isUnlocked ? level.icon : '🔒'}</span>
                {isCompleted && <Check className="w-5 h-5" />}
                {isCurrent && <Star className="w-5 h-5 fill-current drop-shadow-sm" />}
                {!isUnlocked && <Lock className="w-5 h-5" />}
              </motion.button>

              {/* Level Info Card */}
              {isUnlocked && (
                <div className={`mt-3 text-center px-4 py-2 rounded-2xl ${isCurrent ? 'bg-white shadow-md border-2 border-pink-200' : 'bg-white/60'}`}>
                  <p className="font-black text-slate-800 text-sm">{level.title}</p>
                  <p className="text-xs text-slate-500 font-semibold">{level.subtitle}</p>
                  <div className="flex items-center justify-center gap-1 mt-1">
                    <Zap className="w-3 h-3 text-fuchsia-500" />
                    <span className="text-xs font-black text-fuchsia-600">
                      {level.questions.reduce((s, q) => s + q.xp, 0)} XP
                    </span>
                  </div>
                </div>
              )}

              {!isUnlocked && (
                <p className="mt-2 text-xs font-bold text-slate-400">{level.title}</p>
              )}
            </div>
          );
        })}

        {/* Final Trophy */}
        <div className="self-center flex flex-col items-center mt-4">
          <div className={`w-20 h-20 rounded-full flex items-center justify-center text-3xl border-4 ${completedCount === totalLevels ? 'bg-amber-400 border-amber-300 shadow-xl shadow-amber-300/30' : 'bg-slate-100 border-slate-200'}`}>
            🏆
          </div>
          <p className="text-xs font-black text-slate-400 mt-2">React Şampiyonu</p>
        </div>
      </div>
    </div>
  );
};

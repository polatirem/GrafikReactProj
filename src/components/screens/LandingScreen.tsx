import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Gamepad2 } from 'lucide-react';

interface LandingScreenProps {
  onStartGame: () => void;
  onStartAcademy: () => void;
}

export const LandingScreen: React.FC<LandingScreenProps> = ({ onStartGame, onStartAcademy }) => {
  return (
    <div className="min-h-screen bg-pink-700 overflow-hidden flex items-center justify-center relative select-none">
      
      {/* Animated Clouds/Bubbles Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div 
          animate={{ x: [0, 100, 0], y: [0, -50, 0] }} 
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[10%] left-[10%] w-32 h-32 bg-pink-400/20 rounded-full blur-2xl"
        />
        <motion.div 
          animate={{ x: [0, -150, 0], y: [0, 50, 0] }} 
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-[40%] right-[10%] w-48 h-48 bg-rose-400/20 rounded-full blur-2xl"
        />
        <motion.div 
          animate={{ x: [0, 80, 0], y: [0, -20, 0] }} 
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[10%] left-[20%] w-40 h-40 bg-fuchsia-400/20 rounded-full blur-2xl"
        />
      </div>

      <div className="container mx-auto px-4 z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ scale: 0, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", bounce: 0.5, duration: 0.8 }}
          className="relative mb-8"
        >
          {/* Main Mascot */}
          <div className="w-48 h-48 md:w-64 md:h-64 relative">
            <motion.img 
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              src="/mascot.png" 
              alt="ReactMacerası Mascot" 
              className="w-full h-full object-contain drop-shadow-[0_20px_20px_rgba(190,24,93,0.5)]"
            />
            <motion.img 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              style={{ originX: 2, originY: 2 }}
              src="/tweety.png" 
              alt="Tweety" 
              className="absolute -top-10 -left-10 w-16 h-16 object-contain drop-shadow-lg"
            />
            <motion.img 
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              style={{ originX: -1, originY: 1 }}
              src="/bunny.png" 
              alt="Bunny" 
              className="absolute bottom-0 -right-10 w-20 h-20 object-contain drop-shadow-lg"
            />
          </div>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-5xl md:text-7xl font-black text-white mb-6 drop-shadow-xl tracking-tight"
          style={{ textShadow: '0 4px 0 #9d174d' }} // pink-800
        >
          ReactMacerası
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-xl md:text-2xl text-pink-100 font-bold mb-12 max-w-lg"
        >
          A'dan Z'ye derinlemesine öğren veya oyunlaştırılmış testlerle pratik yap!
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6 w-full max-w-2xl"
        >
          {/* Academy Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onStartAcademy}
            className="flex-1 flex flex-col items-center justify-center gap-2 bg-white text-pink-700 text-xl font-black px-8 py-6 rounded-3xl w-full uppercase tracking-wider transition-colors border-2 border-pink-200"
            style={{ boxShadow: '0 8px 0 #fce7f3' }} // pink-100
          >
            <BookOpen className="w-10 h-10 mb-2" />
            <span>React Akademisi</span>
            <span className="text-xs font-bold text-pink-400 normal-case">Derinlemesine Eğitim</span>
          </motion.button>

          {/* Game Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onStartGame}
            className="flex-1 flex flex-col items-center justify-center gap-2 bg-pink-500 hover:bg-pink-400 text-white text-xl font-black px-8 py-6 rounded-3xl w-full uppercase tracking-wider transition-colors"
            style={{ boxShadow: '0 8px 0 #be185d' }} // pink-700
          >
            <Gamepad2 className="w-10 h-10 mb-2" />
            <span>Oyun Alanı</span>
            <span className="text-xs font-bold text-pink-200 normal-case">Pratik ve Testler</span>
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

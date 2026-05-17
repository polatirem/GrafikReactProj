import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart } from 'lucide-react';
import type { UserState } from '../../types';

interface LessonScreenProps {
  title: string;
  onComplete: () => void;
  onClose: () => void;
  userState: UserState;
}

const lessonContent = [
  { text: "React'e Hoş Geldin! 🎉", type: "title" },
  { text: "React, kullanıcı arayüzleri oluşturmak için kullanılan bir kütüphanedir. Her şeyi küçük parçalara (bileşenlere) böler.", type: "text" },
  { text: "Tıpkı LEGO parçaları gibi! Bir butonu, bir menüyü ayrı ayrı yapıp sonra birleştirirsin.", type: "info" },
  { text: "Hazırsan devam edelim ve XP kazanalım!", type: "action" }
];

export const LessonScreen: React.FC<LessonScreenProps> = ({ onComplete, onClose, userState }) => {
  const [step, setStep] = useState(0);
  const progress = (step / (lessonContent.length - 1)) * 100;

  const handleNext = () => {
    if (step < lessonContent.length - 1) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Lesson Header / Progress Bar */}
      <div className="px-4 py-6 flex items-center gap-4 max-w-4xl mx-auto w-full">
        <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-2">
          <X className="w-6 h-6" />
        </button>
        <div className="flex-1 bg-slate-200 h-4 rounded-full overflow-hidden relative">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-[#58cc02]"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
        <div className="flex items-center gap-1 text-red-500 font-bold">
          <Heart className="w-6 h-6 fill-red-500" />
          <span>{userState.hearts}</span>
        </div>
      </div>

      {/* Lesson Content Area */}
      <div className="flex-1 flex flex-col justify-center items-center px-6 max-w-2xl mx-auto w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="w-full text-center"
          >
            <div className="mb-8 flex justify-center">
              <img src="/tweety.png" alt="Eğitmen" className="w-40 h-40 object-contain drop-shadow-md" />
            </div>

            {lessonContent[step].type === 'title' && (
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-6">{lessonContent[step].text}</h2>
            )}
            
            {lessonContent[step].type === 'text' && (
              <p className="text-xl md:text-2xl text-slate-700 leading-relaxed font-medium">{lessonContent[step].text}</p>
            )}

            {lessonContent[step].type === 'info' && (
              <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-6">
                <p className="text-xl text-blue-800 font-bold">{lessonContent[step].text}</p>
              </div>
            )}

            {lessonContent[step].type === 'action' && (
              <h2 className="text-3xl font-extrabold text-[#58cc02]">{lessonContent[step].text}</h2>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Action Bar */}
      <div className="border-t-2 border-slate-200 p-4 md:p-8 mt-auto bg-white">
        <div className="max-w-4xl mx-auto flex justify-end">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleNext}
            className="w-full md:w-1/2 bg-[#58cc02] hover:bg-[#46a302] text-white text-xl font-black px-8 py-4 rounded-2xl uppercase tracking-wider transition-colors"
            style={{ boxShadow: '0 6px 0 #58a700' }}
          >
            {step === lessonContent.length - 1 ? 'Dersi Bitir' : 'Devam Et'}
          </motion.button>
        </div>
      </div>
    </div>
  );
};

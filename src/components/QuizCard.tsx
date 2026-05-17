import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, Award } from 'lucide-react';

interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswerIndex: number;
}

const questions: Question[] = [
  {
    id: 1,
    text: "Bir React bileşeninin kendi iç verisini tuttuğu yapıya ne ad verilir?",
    options: ["Props", "State", "HTML", "Context"],
    correctAnswerIndex: 1
  },
  {
    id: 2,
    text: "Props ile State arasındaki en temel fark nedir?",
    options: ["Fark yoktur, aynıdır", "Props değiştirilebilir, State sabittir", "State salt okunurdur, Props güncellenebilir", "Props dışarıdan gelir (read-only), State içeride yönetilir"],
    correctAnswerIndex: 3
  }
];

export const QuizCard: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);

  const handleSelect = (index: number) => {
    if (isAnswered) return;
    
    setSelectedOption(index);
    setIsAnswered(true);
    
    if (index === questions[currentQuestion].correctAnswerIndex) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      // Quiz bitti durumu
      setCurrentQuestion(questions.length);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
  };

  const isQuizFinished = currentQuestion >= questions.length;
  const isCorrect = isAnswered && selectedOption === questions[currentQuestion]?.correctAnswerIndex;

  return (
    <div className="bg-white rounded-3xl p-8 shadow-xl border border-blue-100 flex flex-col md:flex-row-reverse items-center gap-8 relative overflow-hidden">
      
      {/* Bunny Mascot Area */}
      <div className="w-full md:w-1/3 flex flex-col items-center text-center relative z-10">
        <div className={`w-40 h-40 mb-4 rounded-full flex items-center justify-center relative overflow-hidden shadow-inner border-4 transition-colors duration-500 ${isAnswered ? (isCorrect ? 'bg-green-100 border-green-300' : 'bg-red-100 border-red-300') : 'bg-blue-50 border-blue-200'}`}>
          <motion.img 
            src="/bunny.png" 
            alt="Sevimli Bunny" 
            className="w-32 object-contain"
            animate={isAnswered ? (isCorrect ? { y: [0, -20, 0], scale: [1, 1.1, 1] } : { x: [-10, 10, -10, 10, 0] }) : { y: 0 }}
            transition={{ duration: 0.5 }}
          />
        </div>
        
        <AnimatePresence mode="wait">
          {!isQuizFinished && (
            <motion.div 
              key={isAnswered ? 'answered' : 'waiting'}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={`p-4 rounded-2xl rounded-tr-none relative shadow-md ${
                !isAnswered ? 'bg-blue-100 text-blue-800' :
                isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
              }`}
            >
              <div className={`absolute -top-3 right-6 w-4 h-4 transform rotate-45 ${
                !isAnswered ? 'bg-blue-100' :
                isCorrect ? 'bg-green-100' : 'bg-red-100'
              }`}></div>
              <p className="text-sm font-semibold mb-1">
                {!isAnswered ? "Hadi test edelim!" : isCorrect ? "Harikasın! Doğru cevap 🎉" : "Ups! Bir daha düşünelim 🤔"}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Quiz Area */}
      <div className="w-full md:w-2/3 flex flex-col relative z-10">
        {!isQuizFinished ? (
          <>
            <div className="mb-6">
              <span className="text-sm font-bold text-blue-500 mb-2 block">Soru {currentQuestion + 1} / {questions.length}</span>
              <h3 className="text-xl md:text-2xl font-bold text-slate-800">{questions[currentQuestion].text}</h3>
            </div>
            
            <div className="flex flex-col gap-3 mb-6">
              {questions[currentQuestion].options.map((option, index) => {
                const isSelected = selectedOption === index;
                const isCorrectOption = index === questions[currentQuestion].correctAnswerIndex;
                
                let buttonStyle = "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-slate-300";
                
                if (isAnswered) {
                  if (isCorrectOption) {
                    buttonStyle = "bg-green-100 border-green-400 text-green-800 font-bold";
                  } else if (isSelected && !isCorrectOption) {
                    buttonStyle = "bg-red-100 border-red-400 text-red-800";
                  } else {
                    buttonStyle = "bg-slate-50 border-slate-200 text-slate-400 opacity-50";
                  }
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleSelect(index)}
                    disabled={isAnswered}
                    className={`text-left p-4 rounded-xl border-2 transition-all duration-300 flex justify-between items-center ${buttonStyle}`}
                  >
                    <span>{option}</span>
                    {isAnswered && isCorrectOption && <CheckCircle2 className="w-5 h-5 text-green-600" />}
                    {isAnswered && isSelected && !isCorrectOption && <XCircle className="w-5 h-5 text-red-600" />}
                  </button>
                );
              })}
            </div>

            <AnimatePresence>
              {isAnswered && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="flex justify-end"
                >
                  <button
                    onClick={handleNext}
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg transition-colors"
                  >
                    {currentQuestion < questions.length - 1 ? 'Sıradaki Soru ➡️' : 'Sonuçları Gör 🏆'}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        ) : (
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex flex-col items-center justify-center text-center py-10"
          >
            <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600 mb-6">
              <Award className="w-10 h-10" />
            </div>
            <h3 className="text-3xl font-bold text-slate-800 mb-2">Tebrikler!</h3>
            <p className="text-lg text-slate-600 mb-6">Testi tamamladınız. Skorunuz: <span className="font-bold text-blue-600">{score} / {questions.length}</span></p>
            <button
              onClick={resetQuiz}
              className="px-6 py-3 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-xl shadow-lg transition-colors"
            >
              Tekrar Çöz
            </button>
          </motion.div>
        )}
      </div>

      <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl"></div>
    </div>
  );
};

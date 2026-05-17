import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, CheckCircle2, XCircle, Lightbulb, Keyboard, Code2, ToggleLeft } from 'lucide-react';
import type { UserState } from '../../types';
import { GAME_LEVELS } from '../../data/gameData';
import type { GameLevel, Question } from '../../data/gameData';

interface QuizScreenProps {
  levelId: number;
  onComplete: (xpGained: number) => void;
  onFail: () => void;
  onClose: () => void;
  userState: UserState;
}

export const QuizScreen: React.FC<QuizScreenProps> = ({ levelId, onComplete, onFail, onClose, userState }) => {
  const levelData: GameLevel = GAME_LEVELS.find(l => l.id === levelId) ?? GAME_LEVELS[0];
  const questions: Question[] = levelData.questions;

  const [currentQ, setCurrentQ] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [typedAnswer, setTypedAnswer] = useState('');
  const [blankAnswers, setBlankAnswers] = useState<string[]>([]);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [hearts, setHearts] = useState(userState.hearts);
  const [totalXp, setTotalXp] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const question = questions[currentQ];
  const progress = ((currentQ) / questions.length) * 100;

  useEffect(() => {
    setTypedAnswer('');
    setBlankAnswers(question.blanks?.map(() => '') ?? []);
    setSelectedOpt(null);
    setIsAnswered(false);
    setIsCorrect(false);
    setShowExplanation(false);
    if (inputRef.current) inputRef.current.focus();
  }, [currentQ]);

  const checkAnswer = () => {
    let correct = false;
    if (question.type === 'multiple-choice' || question.type === 'true-false') {
      correct = selectedOpt === question.correctIndex;
    } else if (question.type === 'type-answer' || question.type === 'code-complete') {
      correct = typedAnswer.trim().toLowerCase() === (question.correctAnswer ?? '').toLowerCase();
    } else if (question.type === 'fill-blank') {
      correct = (question.blanks ?? []).every((b, i) =>
        (blankAnswers[i] ?? '').trim().toLowerCase() === b.answer.toLowerCase()
      );
    }
    setIsCorrect(correct);
    setIsAnswered(true);
    if (!correct) setHearts(h => h - 1);
    else setTotalXp(xp => xp + question.xp);
  };

  const handleNext = () => {
    if (hearts <= 0) { onFail(); return; }
    if (currentQ < questions.length - 1) {
      setCurrentQ(prev => prev + 1);
    } else {
      onComplete(totalXp);
    }
  };

  const typeIcon = {
    'multiple-choice': <ToggleLeft className="w-4 h-4" />,
    'true-false': <ToggleLeft className="w-4 h-4" />,
    'type-answer': <Keyboard className="w-4 h-4" />,
    'code-complete': <Code2 className="w-4 h-4" />,
    'fill-blank': <Lightbulb className="w-4 h-4" />,
  };

  const typeLabel = {
    'multiple-choice': 'Çoktan Seçmeli',
    'true-false': 'Doğru / Yanlış',
    'type-answer': 'Yazarak Cevapla',
    'code-complete': 'Kodu Tamamla',
    'fill-blank': 'Boşluk Doldur',
  };

  const canSubmit = () => {
    if (question.type === 'multiple-choice' || question.type === 'true-false') return selectedOpt !== null;
    if (question.type === 'type-answer' || question.type === 'code-complete') return typedAnswer.trim().length > 0;
    if (question.type === 'fill-blank') return blankAnswers.every(a => a.trim().length > 0);
    return false;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-fuchsia-50 to-rose-50 flex flex-col">

      {/* Header */}
      <div className="px-6 py-4 flex items-center gap-4 max-w-3xl mx-auto w-full">
        <button onClick={onClose} className="p-2 rounded-xl hover:bg-white/60 text-slate-400 hover:text-pink-500 transition-all">
          <X className="w-5 h-5" />
        </button>
        <div className="flex-1 bg-pink-100 h-4 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-pink-400 to-fuchsia-500 rounded-full"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        </div>
        <div className="flex items-center gap-1.5 font-black text-rose-500 bg-white/60 backdrop-blur px-3 py-1.5 rounded-full border border-rose-200">
          <Heart className="w-4 h-4 fill-rose-500" />
          <span>{hearts}</span>
        </div>
        <div className="text-xs font-bold text-fuchsia-600 bg-white/60 px-3 py-1.5 rounded-full border border-fuchsia-200">
          {currentQ + 1} / {questions.length}
        </div>
      </div>

      {/* Question Area */}
      <div className="flex-1 flex flex-col px-6 max-w-3xl mx-auto w-full pt-6 pb-2">

        {/* Question Type Badge */}
        <div className="flex items-center gap-2 mb-5">
          <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-pink-500 bg-pink-100 px-3 py-1.5 rounded-full">
            {typeIcon[question.type]}
            {typeLabel[question.type]}
          </span>
          <span className="text-xs font-bold text-fuchsia-400">+{question.xp} XP</span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQ}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.25 }}
          >
            <h2 className="text-2xl font-extrabold text-slate-800 mb-6 leading-snug">{question.question}</h2>

            {/* Code block (for code-complete) */}
            {question.code && (
              <pre className="bg-slate-900 text-pink-100 p-4 rounded-2xl text-sm font-mono mb-6 overflow-x-auto border border-pink-500/20 leading-relaxed">
                {question.code.replace('_____', isAnswered ? (question.correctAnswer ?? '') : '___')}
              </pre>
            )}

            {/* MULTIPLE CHOICE & TRUE/FALSE */}
            {(question.type === 'multiple-choice' || question.type === 'true-false') && (
              <div className="flex flex-col gap-3">
                {(question.options ?? []).map((opt, idx) => {
                  let cls = 'border-2 border-slate-200 bg-white text-slate-700 hover:border-pink-400 hover:bg-pink-50';
                  if (!isAnswered && selectedOpt === idx) cls = 'border-2 border-pink-500 bg-pink-50 text-pink-700';
                  if (isAnswered && idx === question.correctIndex) cls = 'border-2 border-green-400 bg-green-50 text-green-700';
                  if (isAnswered && selectedOpt === idx && idx !== question.correctIndex) cls = 'border-2 border-red-400 bg-red-50 text-red-700';
                  if (isAnswered && idx !== question.correctIndex && selectedOpt !== idx) cls = 'border-2 border-slate-100 bg-slate-50 text-slate-400 opacity-60';
                  return (
                    <button
                      key={idx}
                      disabled={isAnswered}
                      onClick={() => setSelectedOpt(idx)}
                      className={`w-full text-left p-4 rounded-2xl text-base font-bold transition-all shadow-sm ${cls}`}
                    >
                      <span className="inline-block w-7 h-7 rounded-full border-2 border-current text-center text-sm mr-3 leading-5">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      {opt}
                    </button>
                  );
                })}
              </div>
            )}

            {/* TYPE ANSWER & CODE COMPLETE */}
            {(question.type === 'type-answer' || question.type === 'code-complete') && (
              <div>
                <input
                  ref={inputRef}
                  type="text"
                  disabled={isAnswered}
                  value={typedAnswer}
                  onChange={e => setTypedAnswer(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter' && canSubmit() && !isAnswered) checkAnswer(); }}
                  placeholder={question.type === 'code-complete' ? 'Kodu buraya yazın...' : 'Cevabınızı yazın...'}
                  className={`w-full px-5 py-4 text-lg font-mono rounded-2xl border-2 outline-none transition-all ${
                    !isAnswered ? 'border-pink-300 focus:border-pink-500 bg-white' :
                    isCorrect ? 'border-green-400 bg-green-50 text-green-700' :
                    'border-red-400 bg-red-50 text-red-700'
                  }`}
                />
                {isAnswered && !isCorrect && (
                  <p className="mt-2 text-sm font-bold text-slate-500">
                    Doğru cevap: <span className="text-green-600 font-black">{question.correctAnswer}</span>
                  </p>
                )}
              </div>
            )}

            {/* FILL BLANK */}
            {question.type === 'fill-blank' && (
              <div className="space-y-5">
                {(question.blanks ?? []).map((blank, i) => (
                  <div key={i} className="bg-white rounded-2xl border-2 border-slate-200 p-5">
                    <p className="text-sm font-bold text-slate-600 mb-3">{blank.text}</p>
                    <input
                      type="text"
                      disabled={isAnswered}
                      value={blankAnswers[i] ?? ''}
                      onChange={e => {
                        const updated = [...blankAnswers];
                        updated[i] = e.target.value;
                        setBlankAnswers(updated);
                      }}
                      placeholder="Cevabı yazın..."
                      className={`w-full px-4 py-3 font-mono text-base rounded-xl border-2 outline-none transition-all ${
                        !isAnswered ? 'border-pink-300 focus:border-pink-500' :
                        (blankAnswers[i] ?? '').toLowerCase().trim() === blank.answer.toLowerCase()
                          ? 'border-green-400 bg-green-50 text-green-700'
                          : 'border-red-400 bg-red-50 text-red-700'
                      }`}
                    />
                    {isAnswered && (blankAnswers[i] ?? '').toLowerCase().trim() !== blank.answer.toLowerCase() && (
                      <p className="mt-1 text-xs font-bold text-slate-400">
                        Doğru: <span className="text-green-600">{blank.answer}</span>
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Action Bar */}
      <div className={`mt-auto border-t-2 transition-colors duration-300 ${
        !isAnswered ? 'border-pink-100 bg-white/80 backdrop-blur' :
        isCorrect ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'
      }`}>
        <div className="p-5 max-w-3xl mx-auto w-full flex flex-col gap-4">

          {/* Explanation */}
          {isAnswered && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-start gap-3"
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${isCorrect ? 'bg-green-200 text-green-600' : 'bg-red-200 text-red-600'}`}>
                {isCorrect ? <CheckCircle2 className="w-6 h-6" /> : <XCircle className="w-6 h-6" />}
              </div>
              <div>
                <p className={`font-black text-lg ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
                  {isCorrect ? 'Harika! Doğru!' : 'Yanlış Cevap'}
                </p>
                <p className="text-sm text-slate-600 mt-1">{question.explanation}</p>
              </div>
            </motion.div>
          )}

          <div className="flex gap-3">
            {isAnswered && (
              <button
                onClick={() => setShowExplanation(!showExplanation)}
                className="px-5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-sm flex items-center gap-2 transition-all"
              >
                <Lightbulb className="w-4 h-4" />
                İpucu
              </button>
            )}
            <motion.button
              whileTap={{ scale: 0.97 }}
              disabled={!canSubmit() && !isAnswered}
              onClick={isAnswered ? handleNext : checkAnswer}
              className={`flex-1 py-4 rounded-2xl text-white text-lg font-black uppercase tracking-wider transition-all shadow-lg ${
                (!canSubmit() && !isAnswered) ? 'bg-pink-200 cursor-not-allowed' :
                !isAnswered ? 'bg-pink-500 hover:bg-pink-600 shadow-pink-500/30' :
                isCorrect ? 'bg-green-500 hover:bg-green-600 shadow-green-500/30' :
                'bg-red-500 hover:bg-red-600 shadow-red-500/30'
              }`}
            >
              {!isAnswered ? 'Kontrol Et' : currentQ < questions.length - 1 ? 'Sonraki →' : 'Bitir 🎉'}
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
};

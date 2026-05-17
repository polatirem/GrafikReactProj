import React from 'react';
import { motion } from 'framer-motion';
import { LessonContent } from './LessonContent';
import { InteractiveComponent } from './InteractiveComponent';
import { HookExplanation } from './HookExplanation';
import { QuizCard } from './QuizCard';
import { Settings, PlayCircle, Trophy } from 'lucide-react';

export const LearningJourney: React.FC = () => {
  return (
    <div id="learning-journey" className="pt-20 pb-32 bg-slate-50 relative">
      {/* Roadmap Line Background */}
      <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-secondary to-accent hidden lg:block opacity-20 -translate-x-1/2"></div>
      
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-2 bg-white rounded-full border border-slate-200 shadow-sm text-primary font-bold text-sm mb-4"
          >
            Öğrenme Yolculuğu
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">Maceraya Başlıyoruz!</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            React'in büyülü dünyasında adım adım ilerleyerek State'i, Props'u ve Hook'ları interaktif olarak öğrenelim.
          </p>
        </div>

        <div className="flex flex-col gap-24 relative z-10">
          
          {/* Adım 1: State ve Props Deneyimi (Mevcut) */}
          <div className="relative">
            {/* Nokta */}
            <div className="absolute left-1/2 -top-10 w-6 h-6 bg-primary rounded-full border-4 border-white shadow-md hidden lg:block -translate-x-1/2 z-20"></div>
            <LessonContent 
              id="journey-step-1"
              title="Adım 1: State ve Props Büyüsü"
              description={
                <>
                  <p>React'te veriyi saklamak için <strong>State</strong>, bu veriyi diğer bileşenlere aktarmak için <strong>Props</strong> kullanırız.</p>
                  <p>Aşağıdaki sihirli kutunun durumunu değiştir ve nasıl tepki verdiğini izle!</p>
                </>
              }
              icon={<Settings className="w-8 h-8" />}
            >
              <InteractiveComponent />
            </LessonContent>
          </div>

          {/* Adım 2: Hook'lar (Yeni) */}
          <div className="relative">
             <div className="absolute left-1/2 -top-10 w-6 h-6 bg-yellow-500 rounded-full border-4 border-white shadow-md hidden lg:block -translate-x-1/2 z-20"></div>
            <LessonContent 
              id="journey-step-2"
              title="Adım 2: Hook'ları Anlamak"
              description={
                <>
                  <p>React'te fonksiyonel bileşenlere güç katan yapılara <strong>Hook</strong> denir. En popüler ikilisi <code>useState</code> ve <code>useEffect</code>'tir.</p>
                  <p>Eğitmenimiz Tweety sana <code>useEffect</code>'in nasıl çalıştığını canlı olarak gösterecek.</p>
                </>
              }
              icon={<PlayCircle className="w-8 h-8" />}
              isReversed
            >
              <HookExplanation />
            </LessonContent>
          </div>

          {/* Adım 3: Quiz (Yeni) */}
          <div className="relative">
             <div className="absolute left-1/2 -top-10 w-6 h-6 bg-blue-500 rounded-full border-4 border-white shadow-md hidden lg:block -translate-x-1/2 z-20"></div>
            <LessonContent 
              id="journey-step-3"
              title="Adım 3: Bilgi Testi"
              description={
                <>
                  <p>Şimdiye kadar öğrendiklerini test etme zamanı!</p>
                  <p>Sevimli tavşan arkadaşımız sana eşlik edecek. Doğru cevapları bul ve rozeti kap.</p>
                </>
              }
              icon={<Trophy className="w-8 h-8" />}
            >
              <QuizCard />
            </LessonContent>
          </div>

        </div>
      </div>
    </div>
  );
};

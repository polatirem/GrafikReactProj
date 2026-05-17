import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, Palette, Box } from 'lucide-react';

interface MagicBoxProps {
  shape: 'square' | 'circle' | 'rounded';
  color: string;
}

const MagicBox: React.FC<MagicBoxProps> = ({ shape, color }) => {
  const borderRadius = shape === 'circle' ? '50%' : shape === 'rounded' ? '20%' : '0%';

  return (
    <motion.div
      layout
      className="w-32 h-32 shadow-xl shadow-slate-200/50 flex items-center justify-center text-white font-bold"
      style={{ backgroundColor: color, borderRadius }}
      initial={{ scale: 0 }}
      animate={{ scale: 1, rotate: 360 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
    >
      <Box className="w-10 h-10" />
    </motion.div>
  );
};

export const InteractiveComponent: React.FC = () => {
  const [colorIndex, setColorIndex] = useState(0);
  const [shape, setShape] = useState<'square' | 'circle' | 'rounded'>('rounded');
  const [clickCount, setClickCount] = useState(0);

  const colors = ['#d946ef', '#3b82f6', '#eab308', '#22c55e', '#ef4444'];
  const shapes: ('square' | 'circle' | 'rounded')[] = ['square', 'rounded', 'circle'];

  const handleColorChange = () => {
    setColorIndex((prev) => (prev + 1) % colors.length);
    setClickCount(c => c + 1);
  };

  const handleShapeChange = () => {
    const currentShapeIndex = shapes.indexOf(shape);
    setShape(shapes[(currentShapeIndex + 1) % shapes.length]);
    setClickCount(c => c + 1);
  };

  return (
    <div className="bg-white rounded-3xl p-8 shadow-2xl border border-slate-100 flex flex-col items-center">
      <div className="text-center mb-8">
        <h3 className="text-xl font-bold text-slate-800 mb-2">Canlı State & Props Deneyimi</h3>
        <p className="text-slate-500 text-sm">Butonlara tıklayarak Magic Box'ın State'ini değiştirin. Değişen State, Magic Box'a Props olarak iletilir.</p>
      </div>

      <div className="flex flex-col items-center justify-center gap-10 w-full mb-8">
        
        {/* The Component that receives props */}
        <div className="h-40 flex items-center justify-center">
          <MagicBox shape={shape} color={colors[colorIndex]} />
        </div>

        {/* Controls that change the state */}
        <div className="flex flex-wrap gap-4 justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleColorChange}
            className="flex items-center gap-2 px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl transition-colors"
          >
            <Palette className="w-5 h-5 text-primary" />
            Renk Değiştir (State)
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleShapeChange}
            className="flex items-center gap-2 px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl transition-colors"
          >
            <RefreshCw className="w-5 h-5 text-secondary" />
            Şekil Değiştir (State)
          </motion.button>
        </div>
      </div>

      <div className="w-full bg-slate-50 rounded-xl p-4 border border-slate-100 text-sm font-mono flex flex-col gap-2">
        <div className="flex justify-between items-center text-slate-500 border-b border-slate-200 pb-2">
          <span>Geçerli State Değerleri</span>
          <span className="bg-primary/10 text-primary px-2 py-1 rounded-md text-xs">Tıklama: {clickCount}</span>
        </div>
        <div className="text-slate-700">
          <span className="text-purple-600">const</span> [color, setColor] = useState(<span className="text-green-600">"{colors[colorIndex]}"</span>);
        </div>
        <div className="text-slate-700">
          <span className="text-purple-600">const</span> [shape, setShape] = useState(<span className="text-green-600">"{shape}"</span>);
        </div>
        <div className="text-slate-400 mt-2 italic text-xs">
          // Bu stateler MagicBox bileşenine props olarak gönderilir:
        </div>
        <div className="text-slate-700 mt-1">
          &lt;<span className="text-blue-600">MagicBox</span> <span className="text-sky-500">shape</span>=<span className="text-green-600">"{shape}"</span> <span className="text-sky-500">color</span>=<span className="text-green-600">"{colors[colorIndex]}"</span> /&gt;
        </div>
      </div>
    </div>
  );
};

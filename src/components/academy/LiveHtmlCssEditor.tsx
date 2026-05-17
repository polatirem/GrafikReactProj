import React, { useState, useEffect } from 'react';
import { Play, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';

interface LiveHtmlCssEditorProps {
  initialCode?: string;
  expectedOutput?: string;
  instruction?: string;
  onSuccess?: () => void;
}

export const LiveHtmlCssEditor: React.FC<LiveHtmlCssEditorProps> = ({ 
  initialCode = '', 
  expectedOutput = '', 
  instruction = '',
  onSuccess 
}) => {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState(initialCode);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    setCode(initialCode);
    setOutput(initialCode);
    setIsSuccess(false);
    setValidationError(null);
  }, [initialCode]);

  const handleRun = () => {
    setOutput(code);
    
    // Simple validation rules
    if (expectedOutput) {
      if (expectedOutput === '<h1>Merhaba HTML5!</h1>') {
        const containsHeading = /<h1>\s*Merhaba HTML5!\s*<\/h1>/i.test(code);
        if (containsHeading) {
          setIsSuccess(true);
          setValidationError(null);
          if (onSuccess) onSuccess();
        } else {
          setValidationError('Lütfen tam olarak "<h1>Merhaba HTML5!</h1>" yazın.');
          setIsSuccess(false);
        }
      } else if (expectedOutput === 'display: flex') {
        const containsFlex = /display\s*:\s*flex/i.test(code) && /justify-content\s*:\s*center/i.test(code);
        if (containsFlex) {
          setIsSuccess(true);
          setValidationError(null);
          if (onSuccess) onSuccess();
        } else {
          setValidationError('Stillere "display: flex;" ve "justify-content: center;" eklemeyi unutmayın.');
          setIsSuccess(false);
        }
      }
    }
  };

  const handleReset = () => {
    setCode(initialCode);
    setOutput(initialCode);
    setIsSuccess(false);
    setValidationError(null);
  };

  return (
    <div className="bg-slate-900 rounded-3xl p-6 text-white border border-pink-500/20 shadow-xl flex flex-col h-full min-h-[450px]">
      <h3 className="text-xl font-bold text-pink-400 mb-4">Canlı HTML/CSS Kod Editörü</h3>
      
      {instruction && (
        <div className="bg-pink-950/40 border border-pink-500/20 p-4 rounded-2xl mb-4 text-sm font-semibold text-pink-200">
          {instruction}
        </div>
      )}

      {/* Editor & Output Dual Layout */}
      <div className="flex-1 flex flex-col md:flex-row gap-4 mb-4">
        {/* Editor Area */}
        <div className="flex-1 flex flex-col">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Kod Editörü</label>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="flex-1 w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 font-mono text-sm focus:outline-none focus:border-pink-500 text-pink-100/90 resize-none h-48 md:h-auto"
          />
        </div>

        {/* Live Preview Area */}
        <div className="flex-1 flex flex-col">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Önizleme Çıktısı</label>
          <div className="flex-1 bg-white rounded-2xl p-4 overflow-auto min-h-[150px] text-slate-850 flex items-center justify-center border border-slate-800">
            <div 
              className="w-full h-full"
              dangerouslySetInnerHTML={{ __html: output }}
            />
          </div>
        </div>
      </div>

      {/* Feedback Panel */}
      {isSuccess && (
        <div className="bg-green-950/40 border border-green-500/30 p-4 rounded-2xl mb-4 flex items-center gap-3 text-green-200 text-sm">
          <CheckCircle2 className="w-6 h-6 text-green-400 shrink-0" />
          <span>Tebrikler! Kod başarıyla doğrulandı ve çalıştırıldı! +10 XP</span>
        </div>
      )}

      {validationError && (
        <div className="bg-red-950/40 border border-red-500/30 p-4 rounded-2xl mb-4 flex items-center gap-3 text-red-200 text-sm">
          <AlertCircle className="w-6 h-6 text-red-400 shrink-0" />
          <span>{validationError}</span>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-4">
        <button
          onClick={handleRun}
          className="flex-1 flex items-center justify-center gap-2 bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 px-6 rounded-2xl shadow-lg shadow-pink-500/20 transition-all uppercase tracking-wider text-sm"
        >
          <Play className="w-4 h-4 fill-current" />
          Kodu Çalıştır
        </button>
        <button
          onClick={handleReset}
          className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 font-bold py-3 px-6 rounded-2xl transition-all uppercase tracking-wider text-sm flex items-center gap-2"
        >
          <RefreshCw className="w-4 h-4" />
          Sıfırla
        </button>
      </div>
    </div>
  );
};

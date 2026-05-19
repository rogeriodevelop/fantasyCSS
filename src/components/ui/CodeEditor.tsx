import { useState, useEffect } from 'react';
import { Eye, HelpCircle, Code } from 'lucide-react';
import { soundFX } from '../../utils/audio';

interface CodeEditorProps {
  selector: string;
  defaultCode: string;
  onChange: (value: string) => void;
  properties: string[];
  hint: string;
  solution: string;
}

export default function CodeEditor({ selector, defaultCode, onChange, properties, hint, solution }: CodeEditorProps) {
  const [code, setCode] = useState(defaultCode);
  const [showHint, setShowHint] = useState(false);
  const [lineCount, setLineCount] = useState(4);

  // Sincronizar com alteração de fase
  useEffect(() => {
    setCode(defaultCode);
    onChange(defaultCode);
  }, [defaultCode]);

  // Recalcular linhas dinamicamente para a numeração de linhas
  useEffect(() => {
    const lines = code.split('\n').length;
    setLineCount(Math.max(4, lines + 1));
  }, [code]);

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setCode(val);
    onChange(val);
  };

  const handleRevealSolution = () => {
    soundFX.playClick();
    setCode(solution);
    onChange(solution);
  };

  return (
    <div className="w-full flex flex-col bg-slate-950 border-2 border-slate-800 rounded-xl overflow-hidden shadow-2xl relative">
      {/* Barra de Topo do Editor */}
      <div className="bg-slate-900 px-4 py-2 flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Code className="w-4 h-4 text-amber-500" />
          <span 
            className="text-slate-200 text-xs font-bold tracking-widest uppercase"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            PERGAMINHO DE ALQUIMIA (CSS)
          </span>
        </div>

        {/* Tags de propriedades sugeridas para a fase */}
        <div className="hidden sm:flex items-center gap-1.5 select-none">
          {properties.map((prop) => (
            <span 
              key={prop}
              className="text-[9px] font-bold bg-indigo-950/60 border border-indigo-500/30 text-indigo-300 px-2 py-0.5 rounded uppercase tracking-wider"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              {prop}
            </span>
          ))}
        </div>
      </div>

      {/* Área Principal do Editor de Código */}
      <div className="relative flex flex-1 bg-slate-950 min-h-[160px] md:min-h-[200px]">
        {/* Numeração de Linhas da IDE */}
        <div className="bg-slate-950 border-r border-slate-800/80 px-2 text-right select-none text-[10px] md:text-xs text-slate-600 font-mono py-4 flex flex-col gap-1 w-8 shrink-0">
          {Array.from({ length: lineCount }).map((_, i) => (
            <div key={i} className="h-5">{i + 1}</div>
          ))}
        </div>

        {/* Área de Input do Usuário */}
        <div className="flex-1 flex flex-col font-mono text-xs md:text-sm py-4 px-3 text-slate-300 relative overflow-hidden">
          
          {/* Seletor do CSS Fixado no Topo */}
          <div className="text-amber-400 font-bold select-none h-5 flex items-center">
            {selector} <span className="text-slate-500 ml-1">{`{`}</span>
          </div>

          {/* Editor de Texto editável */}
          <textarea
            value={code}
            onChange={handleTextareaChange}
            spellCheck={false}
            className="w-full bg-transparent text-slate-100 focus:outline-none resize-none font-mono text-xs md:text-sm border-0 p-0 leading-5 z-10 flex-1 min-h-[80px]"
            placeholder="/* Digite suas propriedades místicas aqui */"
            style={{ 
              lineHeight: '20px',
              fontFamily: "Courier New, monospace"
            }}
          />

          {/* Fechamento do Seletor CSS */}
          <div className="text-slate-500 font-bold select-none h-5 mt-2 flex items-center">
            {`}`}
          </div>
        </div>

        {/* Dica Flutuante se Ativo */}
        {showHint && (
          <div className="absolute inset-x-0 top-0 bg-slate-900 border-b border-slate-800 p-3 text-xs text-amber-300 leading-relaxed z-20 flex gap-2 items-start animate-slide-down">
            <HelpCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <div className="flex-1">
              <strong className="font-bold block mb-0.5">DICA DE SOBREVIVÊNCIA:</strong>
              {hint}
            </div>
            <button 
              onClick={() => setShowHint(false)}
              className="text-[10px] bg-slate-800 hover:bg-slate-700 px-2 py-0.5 rounded border border-slate-700 text-slate-300 font-bold uppercase transition-colors"
            >
              Fechar
            </button>
          </div>
        )}
      </div>

      {/* Rodapé com Ações do Editor */}
      <div className="bg-slate-950 border-t border-slate-900 px-4 py-2.5 flex flex-wrap gap-2 justify-between items-center select-none">
        
        {/* Botão de Dica */}
        <button
          onClick={() => {
            soundFX.playClick();
            setShowHint(!showHint);
          }}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[10px] md:text-xs font-bold tracking-widest transition-all duration-200 ${
            showHint 
              ? 'bg-amber-600/20 border-amber-500 text-amber-400 animate-pulse' 
              : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-amber-600/50 hover:text-amber-400'
          }`}
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <HelpCircle className="w-3.5 h-3.5" />
          <span>REVELAR DICA</span>
        </button>

        {/* Revelação Completa de Código se Usuário Desistir */}
        <button
          onClick={handleRevealSolution}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-red-950/20 border border-slate-800 hover:border-red-900/50 text-slate-400 hover:text-red-400 text-[10px] md:text-xs font-bold tracking-widest transition-all"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <Eye className="w-3.5 h-3.5" />
          <span>AUTO-RESOLVER FEITIÇO</span>
        </button>
      </div>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { Play, Volume2, Sparkles, BookOpen } from 'lucide-react';
import { soundFX } from '../../utils/audio';

interface DialogueBoxProps {
  story: string;
  speaker: string;
  avatar: 'knight' | 'mage' | 'rogue' | 'wizard';
  tutorial: string;
  onNext?: () => void;
  isLast?: boolean;
}

export default function DialogueBox({ story, speaker, avatar, tutorial, onNext, isLast }: DialogueBoxProps) {
  const [displayedStory, setDisplayedStory] = useState('');
  const [showTutorial, setShowTutorial] = useState(false);

  // Efeito de Typewriter para a história
  useEffect(() => {
    setDisplayedStory('');
    let idx = 0;
    const interval = setInterval(() => {
      if (idx < story.length) {
        setDisplayedStory((prev) => prev + story.charAt(idx));
        idx++;
        // Emitir um pequeno clique sonoro suave a cada poucos caracteres para imitar JRPG retrô
        if (idx % 4 === 0) {
          soundFX.playClick();
        }
      } else {
        clearInterval(interval);
      }
    }, 15);

    return () => clearInterval(interval);
  }, [story]);

  // Escolha do emoji / avatar temático
  const getAvatarEmoji = () => {
    switch (avatar) {
      case 'knight':
        return '🛡️';
      case 'mage':
        return '🔮';
      case 'rogue':
        return '🗡️';
      case 'wizard':
        return '🧙‍♂️';
      default:
        return '🛡️';
    }
  };

  const getAvatarBg = () => {
    switch (avatar) {
      case 'knight':
        return 'from-blue-600/30 to-slate-900';
      case 'mage':
        return 'from-purple-600/30 to-slate-900';
      case 'rogue':
        return 'from-emerald-600/30 to-slate-900';
      case 'wizard':
        return 'from-amber-600/30 to-slate-900';
    }
  };

  return (
    <div className="w-full flex flex-col gap-3 bg-slate-950/95 border-2 border-amber-600/60 rounded-xl p-4 md:p-5 shadow-2xl relative overflow-hidden backdrop-blur-md">
      {/* Moldura Mística de Canto RPG */}
      <div className="absolute top-1 left-1 w-2 h-2 border-t-2 border-l-2 border-amber-500 rounded-tl" />
      <div className="absolute top-1 right-1 w-2 h-2 border-t-2 border-r-2 border-amber-500 rounded-tr" />
      <div className="absolute bottom-1 left-1 w-2 h-2 border-b-2 border-l-2 border-amber-500 rounded-bl" />
      <div className="absolute bottom-1 right-1 w-2 h-2 border-b-2 border-r-2 border-amber-500 rounded-br" />

      {/* Grid Superior: Avatar + Nome + História */}
      <div className="flex gap-4 items-start">
        {/* Retrato do Orador */}
        <div className={`w-14 h-14 md:w-16 md:h-16 rounded-lg border-2 border-amber-500/50 bg-gradient-to-br ${getAvatarBg()} flex items-center justify-center text-3xl shadow-md shrink-0 relative group`}>
          <span className="group-hover:scale-110 transition-transform duration-200">
            {getAvatarEmoji()}
          </span>
          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-slate-950 border border-amber-500 rounded-full flex items-center justify-center">
            <Sparkles className="w-2.5 h-2.5 text-amber-400" />
          </div>
        </div>

        {/* Conteúdo de Texto */}
        <div className="flex-1 flex flex-col min-h-[4.5rem]">
          {/* Nome do Orador com fonte Cinzel */}
          <span 
            className="text-amber-400 text-xs md:text-sm font-bold tracking-widest"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {speaker}
          </span>
          {/* Narrativa da Missão com efeito Typewriter */}
          <p 
            className="text-slate-100 text-xs md:text-sm leading-relaxed mt-1 font-medium italic select-none"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            "{displayedStory}"
          </p>
        </div>
      </div>

      {/* Linha Divisória de Estilo Antigo */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-amber-600/30 to-transparent my-1" />

      {/* Seção Inferior: Instruções / Dicas de Grimório de Magia */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex-1">
          <button
            onClick={() => {
              soundFX.playClick();
              setShowTutorial(!showTutorial);
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[11px] font-semibold tracking-wider transition-all duration-200 ${
              showTutorial 
                ? 'bg-amber-600/20 border-amber-500 text-amber-300' 
                : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-amber-600/50 hover:text-amber-400'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            {showTutorial ? 'OCULTAR GRIMÓRIO' : 'REVELAR GRIMÓRIO (TUTORIAL)'}
          </button>

          {showTutorial && (
            <div 
              className="mt-2.5 p-3 rounded-lg bg-indigo-950/40 border border-indigo-500/30 text-indigo-200 text-xs leading-relaxed animate-fade-in"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              <div className="font-semibold text-indigo-400 flex items-center gap-1 mb-1 text-[11px]">
                <Volume2 className="w-3 h-3" /> CONHECIMENTO RETRÔ:
              </div>
              {tutorial}
            </div>
          )}
        </div>

        {/* Botão de Avanço / Próximo Nível se aplicável */}
        {onNext && (
          <button
            onClick={() => {
              soundFX.playClick();
              onNext();
            }}
            className="flex items-center justify-center gap-1.5 px-5 py-2 rounded-lg bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-slate-950 font-bold text-xs tracking-widest border border-amber-400/30 shadow-lg shadow-amber-600/20 active:translate-y-0.5 transition-all w-full md:w-auto hover:brightness-110"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <span>{isLast ? 'FINALIZAR JORNADA' : 'AVANÇAR MISSO'}</span>
            <Play className="w-3 h-3 fill-slate-950 text-slate-950" />
          </button>
        )}
      </div>
    </div>
  );
}

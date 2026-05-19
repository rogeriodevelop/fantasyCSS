import { useEffect } from 'react';
import { Award, Compass, Play, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundFX } from '../../utils/audio';

interface ConfirmModalProps {
  levelId: number;
  title: string;
  category: string;
  story: string;
  onNext: () => void;
  xpGained?: number;
  isLast?: boolean;
}

export default function ConfirmModal({
  levelId,
  title,
  category,
  story,
  onNext,
  xpGained = 100,
  isLast
}: ConfirmModalProps) {
  
  // Tocar música e atirar confetes quando abrir o modal de vitória
  useEffect(() => {
    // Tocar fanfarra 8-bit de vitória
    soundFX.playWin();

    // Atirar fogos de confete gloriosos
    const duration = 2 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);

    return () => clearInterval(interval);
  }, [levelId]);

  return (
    <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
      
      {/* Caixa do Modal de Vitória com Moldura RPG de Ouro Brilhante */}
      <div className="w-full max-w-md bg-slate-950 border-2 border-amber-500 rounded-2xl p-6 shadow-2xl relative text-center overflow-hidden animate-zoom-in">
        
        {/* Luz Mística no Fundo */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-amber-500/10 blur-[80px] rounded-full pointer-events-none" />

        {/* Detalhes de Cantos */}
        <div className="absolute top-1.5 left-1.5 w-3 h-3 border-t-2 border-l-2 border-amber-500 rounded-tl" />
        <div className="absolute top-1.5 right-1.5 w-3 h-3 border-t-2 border-r-2 border-amber-500 rounded-tr" />
        <div className="absolute bottom-1.5 left-1.5 w-3 h-3 border-b-2 border-l-2 border-amber-500 rounded-bl" />
        <div className="absolute bottom-1.5 right-1.5 w-3 h-3 border-b-2 border-r-2 border-amber-500 rounded-br" />

        {/* Emblema de Conquista */}
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 border border-amber-300 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-amber-500/25 animate-bounce">
          <Award className="w-8 h-8 text-slate-950 stroke-[2.5]" />
        </div>

        {/* Título de Vitória Clássica JRPG */}
        <h2 
          className="text-amber-400 text-lg md:text-xl font-bold tracking-widest leading-none mb-1 text-center"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          VITÓRIA GLORIOSA!
        </h2>
        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-4">
          NÍVEL {levelId}: {title}
        </span>

        {/* Categoria do Aprendizado */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-950/60 border border-indigo-500/30 text-indigo-300 text-[10px] font-bold uppercase tracking-widest mb-4">
          <Compass className="w-3.5 h-3.5" />
          <span>DOMÍNIO: {category}</span>
        </div>

        {/* Recompensa de XP */}
        <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl mb-4 relative overflow-hidden flex items-center justify-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
          <span 
            className="text-slate-100 text-sm font-bold tracking-wider"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            RECOMPENSA: <span className="text-amber-400">+{xpGained} XP</span>
          </span>
          <div className="absolute -top-6 -right-6 w-12 h-12 bg-amber-500/10 rotate-45 pointer-events-none" />
        </div>

        {/* Resumo RPG Narrativo da Batalha */}
        <p 
          className="text-slate-300 text-xs leading-relaxed mb-6 italic px-2"
          style={{ fontFamily: 'var(--font-sans)' }}
        >
          "{story}"
        </p>

        {/* Ação: Avançar para a Próxima Missão */}
        <button
          onClick={() => {
            soundFX.playClick();
            onNext();
          }}
          className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs md:text-sm tracking-widest border border-amber-300/30 shadow-lg shadow-amber-500/25 active:translate-y-0.5 hover:brightness-110 transition-all"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <span>{isLast ? 'VER MINHAS CONQUISTAS' : 'AVANÇAR PRÓXIMO NÍVEL'}</span>
          <Play className="w-3.5 h-3.5 fill-slate-950 text-slate-950" />
        </button>

      </div>
    </div>
  );
}

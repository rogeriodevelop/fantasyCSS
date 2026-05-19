import { X, Lock, CheckCircle, ShieldAlert, Award, Compass } from 'lucide-react';
import { type Level } from '../../data/levels';
import { soundFX } from '../../utils/audio';

interface LevelSelectorProps {
  levels: Level[];
  currentLevelId: number;
  unlockedLevelId: number;
  completedLevels: number[];
  onSelectLevel: (id: number) => void;
  onClose: () => void;
}

export default function LevelSelector({
  levels,
  currentLevelId,
  unlockedLevelId,
  completedLevels,
  onSelectLevel,
  onClose
}: LevelSelectorProps) {
  // Separar as fases por categorias temáticas (Reinos)
  const categories = [
    { name: 'O Vale do Flexbox', type: 'Flexbox', range: 'Níveis 1 a 10', bg: 'from-blue-950/40 to-slate-900/60' },
    { name: 'A Cripta do CSS Grid', type: 'CSS Grid', range: 'Níveis 11 a 18', bg: 'from-purple-950/40 to-slate-900/60' },
    { name: 'A Torre do Posicionamento', type: 'Positioning', range: 'Níveis 19 a 23', bg: 'from-amber-950/40 to-slate-900/60' },
    { name: 'A Cúpula da Alquimia Visual', type: 'Alquimia Visual', range: 'Níveis 24 a 30', bg: 'from-emerald-950/40 to-slate-900/60' }
  ];

  return (
    <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-md z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto">
      
      {/* Contêiner do Painel Mapa JRPG */}
      <div className="w-full max-w-4xl bg-slate-950 border-2 border-amber-600/70 rounded-2xl flex flex-col shadow-2xl relative max-h-[90vh] overflow-hidden">
        
        {/* Moldura Mística de Cantos */}
        <div className="absolute top-1 left-1 w-3 h-3 border-t-2 border-l-2 border-amber-500 rounded-tl" />
        <div className="absolute top-1 right-1 w-3 h-3 border-t-2 border-r-2 border-amber-500 rounded-tr" />
        <div className="absolute bottom-1 left-1 w-3 h-3 border-b-2 border-l-2 border-amber-500 rounded-bl" />
        <div className="absolute bottom-1 right-1 w-3 h-3 border-b-2 border-r-2 border-amber-500 rounded-br" />

        {/* Cabeçalho de Seleção de Missão */}
        <div className="p-4 bg-slate-900/80 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Compass className="w-5 h-5 text-amber-500 animate-spin-slow" />
            <div>
              <h2 
                className="text-amber-400 text-sm md:text-base font-bold tracking-widest"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                MAPA REAL DE SELEÇÃO DE MISSÕES
              </h2>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                Escolha a sua próxima zona de combate e domine o CSS!
              </span>
            </div>
          </div>

          <button
            onClick={() => {
              soundFX.playClick();
              onClose();
            }}
            className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-red-400 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Conteúdo Principal do Mapa */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 custom-scrollbar bg-slate-950/40">
          
          {categories.map((category) => {
            const categoryLevels = levels.filter((lvl) => lvl.category === category.type);

            return (
              <div 
                key={category.type}
                className={`p-4 rounded-xl bg-gradient-to-br ${category.bg} border border-slate-800/80 relative overflow-hidden`}
              >
                {/* Cabeçalho da Categoria */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 pb-2 mb-3.5 gap-1">
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-amber-500 shrink-0" />
                    <h3 
                      className="text-slate-100 text-xs md:text-sm font-bold tracking-widest uppercase"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {category.name}
                    </h3>
                  </div>
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                    {category.range}
                  </span>
                </div>

                {/* Grade das Fases */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                  {categoryLevels.map((lvl) => {
                    const isCompleted = completedLevels.includes(lvl.id);
                    const isUnlocked = lvl.id <= unlockedLevelId;
                    const isActive = lvl.id === currentLevelId;

                    return (
                      <button
                        key={lvl.id}
                        disabled={!isUnlocked}
                        onClick={() => {
                          soundFX.playClick();
                          onSelectLevel(lvl.id);
                          onClose();
                        }}
                        className={`group relative p-3 rounded-lg border flex flex-col items-center justify-center text-center gap-1.5 transition-all select-none ${
                          isActive
                            ? 'bg-amber-600/20 border-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.2)]'
                            : isCompleted
                            ? 'bg-slate-900 border-emerald-500/50 text-slate-200 hover:border-emerald-400 hover:bg-slate-900/80'
                            : isUnlocked
                            ? 'bg-slate-900 border-slate-800 hover:border-amber-600/50 text-slate-300 hover:bg-slate-900/70 hover:scale-105'
                            : 'bg-slate-950/80 border-slate-900 text-slate-600 cursor-not-allowed'
                        }`}
                      >
                        {/* Indicador Numérico Grande (estilo RPG retro) */}
                        <span 
                          className={`text-sm md:text-base font-bold tracking-wider ${
                            isActive ? 'text-amber-400' : isCompleted ? 'text-emerald-400' : 'text-slate-400'
                          }`}
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {lvl.id}
                        </span>

                        {/* Título de Fase Curto */}
                        <span className="text-[9px] font-semibold truncate w-full px-1 text-slate-300">
                          {lvl.title}
                        </span>

                        {/* Ícones de Estado */}
                        <div className="absolute top-1 right-1">
                          {!isUnlocked ? (
                            <Lock className="w-2.5 h-2.5 text-slate-700" />
                          ) : isCompleted ? (
                            <CheckCircle className="w-2.5 h-2.5 text-emerald-400 fill-emerald-950" />
                          ) : (
                            <div className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-ping" />
                          )}
                        </div>

                        {/* Efeito Hover do Botão se Ativo */}
                        {isUnlocked && (
                          <div className="absolute inset-0 border border-transparent rounded-lg group-hover:border-amber-500/30 pointer-events-none" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}

        </div>

        {/* Rodapé com Informações de Conquistas */}
        <div className="p-4 bg-slate-900/80 border-t border-slate-800 flex items-center justify-center gap-2 select-none text-[10px] text-amber-500/90 font-bold uppercase tracking-wider text-center">
          <ShieldAlert className="w-3.5 h-3.5" />
          <span>FASES DESBLOQUEADAS: {unlockedLevelId} / 30 | PROGRESsO REAL: {completedLevels.length} CONCLUÍDAS</span>
        </div>
      </div>
    </div>
  );
}

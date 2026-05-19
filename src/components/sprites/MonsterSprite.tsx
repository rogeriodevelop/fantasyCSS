import React from 'react';

interface MonsterSpriteProps {
  type: 'slime' | 'goblin' | 'golem' | 'dragon' | 'boss';
  name: string;
  hp: number;
  maxHp: number;
  isDamaged?: boolean;
  style?: React.CSSProperties;
}

export default function MonsterSprite({ type, name, hp, maxHp, isDamaged, style }: MonsterSpriteProps) {
  // Cores dos monstros
  const getColors = () => {
    switch (type) {
      case 'slime':
        return { primary: '#22c55e', secondary: '#15803d', shadow: 'rgba(34, 197, 94, 0.4)' };
      case 'goblin':
        return { primary: '#84cc16', secondary: '#4f8a10', shadow: 'rgba(132, 204, 22, 0.4)' };
      case 'golem':
        return { primary: '#64748b', secondary: '#334155', shadow: 'rgba(100, 116, 139, 0.4)' };
      case 'dragon':
        return { primary: '#ef4444', secondary: '#991b1b', shadow: 'rgba(239, 68, 68, 0.4)' };
      case 'boss':
        return { primary: '#1e1b4b', secondary: '#4c1d95', shadow: 'rgba(76, 29, 149, 0.6)' };
    }
  };

  const colors = getColors();
  const hpPercent = Math.max(0, (hp / maxHp) * 100);

  return (
    <div
      className={`relative w-16 h-20 flex flex-col items-center justify-end select-none transition-all duration-200 animate-monster-idle`}
      style={{
        filter: isDamaged ? 'brightness(1.5) sepia(1) saturate(5) hue-rotate(-50deg)' : 'none',
        ...style
      }}
    >
      {/* Nome e Vida do Monstro */}
      <div className="absolute -top-10 flex flex-col items-center gap-1 w-24 z-10">
        <span 
          className="text-[9px] font-bold text-red-200 tracking-wider whitespace-nowrap bg-slate-950/80 px-2 py-0.5 border border-red-900/50 rounded"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          {name}
        </span>
        {/* Barra de HP */}
        <div className="w-16 h-1.5 bg-slate-900 border border-slate-700 rounded-full overflow-hidden">
          <div 
            className="h-full bg-red-500 transition-all duration-300"
            style={{ width: `${hpPercent}%` }}
          />
        </div>
      </div>

      {/* Corpo do Monstro desenhado em CSS puro */}
      <div className="relative w-14 h-14 flex flex-col items-center justify-end">
        
        {/* SLIME */}
        {type === 'slime' && (
          <div 
            className="w-12 h-10 rounded-t-full rounded-b-3xl border border-emerald-700 flex flex-col items-center justify-center relative transition-all"
            style={{ 
              background: `radial-gradient(circle at 35% 35%, ${colors.primary} 0%, ${colors.secondary} 100%)`,
              boxShadow: `0 4px 10px ${colors.shadow}`
            }}
          >
            {/* Olhos de cartoon */}
            <div className="flex gap-3 -mt-1">
              <div className="w-2 h-2 bg-white rounded-full flex items-center justify-center relative">
                <div className="w-1 h-1 bg-black rounded-full" />
              </div>
              <div className="w-2 h-2 bg-white rounded-full flex items-center justify-center relative">
                <div className="w-1 h-1 bg-black rounded-full" />
              </div>
            </div>
            {/* Bochecha corada */}
            <div className="absolute bottom-3 left-1.5 w-1.5 h-1 bg-pink-400 rounded-full opacity-60" />
            <div className="absolute bottom-3 right-1.5 w-1.5 h-1 bg-pink-400 rounded-full opacity-60" />
            {/* Sorriso */}
            <div className="w-2 h-1 border-b border-emerald-950 rounded-b-full mt-0.5" />
          </div>
        )}

        {/* GOBLIN */}
        {type === 'goblin' && (
          <div className="w-12 h-12 flex flex-col items-center relative">
            {/* Orelhas Pontudas */}
            <div className="absolute -left-3 top-2 w-4 h-3 bg-lime-500 border border-lime-700 rounded-l-full rotate-[15deg]" />
            <div className="absolute -right-3 top-2 w-4 h-3 bg-lime-500 border border-lime-700 rounded-r-full rotate-[-15deg]" />

            {/* Cabeça */}
            <div 
              className="w-9 h-9 rounded-full border border-lime-700 flex flex-col items-center justify-center relative"
              style={{ background: colors.primary }}
            >
              <div className="flex gap-2.5 -mt-1">
                <div className="w-1.5 h-1.5 bg-yellow-300 rounded-full border border-yellow-600 flex items-center justify-center">
                  <div className="w-0.5 h-0.5 bg-black rounded-full" />
                </div>
                <div className="w-1.5 h-1.5 bg-yellow-300 rounded-full border border-yellow-600 flex items-center justify-center">
                  <div className="w-0.5 h-0.5 bg-black rounded-full" />
                </div>
              </div>
              <div className="w-3.5 h-1 bg-lime-900 rounded-full mt-1" />
            </div>

            {/* Tronco */}
            <div className="w-8 h-4 bg-amber-700 border-x border-t border-slate-900 rounded-t-sm" />
          </div>
        )}

        {/* GOLEM */}
        {type === 'golem' && (
          <div 
            className="w-12 h-12 border border-slate-700 relative rounded-sm flex flex-col items-center justify-around"
            style={{ 
              background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.secondary} 100%)`,
              boxShadow: `0 4px 12px ${colors.shadow}`
            }}
          >
            {/* Rachaduras */}
            <div className="absolute top-1 left-2 w-6 h-0.5 bg-slate-950 opacity-40 rotate-[10deg]" />
            <div className="absolute bottom-2 right-1 w-4 h-0.5 bg-slate-950 opacity-40 rotate-[-20deg]" />

            {/* Olhos Rúnicos Brilhantes */}
            <div className="flex gap-3">
              <div className="w-2.5 h-1 bg-cyan-300 animate-pulse rounded-sm" style={{ boxShadow: '0 0 6px #06b6d4' }} />
              <div className="w-2.5 h-1 bg-cyan-300 animate-pulse rounded-sm" style={{ boxShadow: '0 0 6px #06b6d4' }} />
            </div>
            {/* Runa Central */}
            <div className="w-3 h-3 border border-cyan-400 rotate-45 rounded-sm bg-cyan-950/50 flex items-center justify-center">
              <div className="w-1 h-1 bg-cyan-300 rounded-full" />
            </div>
          </div>
        )}

        {/* DRAGON */}
        {type === 'dragon' && (
          <div className="w-12 h-14 flex flex-col items-center relative">
            {/* Chifres */}
            <div className="absolute -top-3 left-1.5 w-1.5 h-4 bg-amber-500 rounded-t-full rotate-[-15deg]" />
            <div className="absolute -top-3 right-1.5 w-1.5 h-4 bg-amber-500 rounded-t-full rotate-[15deg]" />

            {/* Asas */}
            <div className="absolute -left-5 top-2 w-5 h-7 bg-red-950 border border-red-700 rounded-l-full rotate-[-20deg] opacity-75" />
            <div className="absolute -right-5 top-2 w-5 h-7 bg-red-950 border border-red-700 rounded-r-full rotate-[20deg] opacity-75" />

            {/* Cabeça do Dragão */}
            <div 
              className="w-10 h-10 rounded-lg border border-red-700 flex flex-col items-center justify-around relative"
              style={{ background: `linear-gradient(to bottom, ${colors.primary}, ${colors.secondary})` }}
            >
              {/* Olhos Amarelos Malignos */}
              <div className="flex gap-3 mt-1">
                <div className="w-2 h-1 bg-yellow-400 rotate-[-10deg] rounded-full" />
                <div className="w-2 h-1 bg-yellow-400 rotate-[10deg] rounded-full" />
              </div>

              {/* Narinas soltando fumaça */}
              <div className="flex gap-2">
                <div className="w-1 h-1 bg-red-950 rounded-full" />
                <div className="w-1 h-1 bg-red-950 rounded-full" />
              </div>
            </div>

            {/* Pescoço com Escamas */}
            <div className="w-6 h-4 bg-red-800 border-x border-slate-900" />
          </div>
        )}

        {/* BOSS (REI DEMÔNIO) */}
        {type === 'boss' && (
          <div className="w-14 h-14 flex flex-col items-center relative">
            {/* Coroa de Fogo */}
            <div className="absolute -top-3.5 flex gap-1 items-end">
              <div className="w-1 h-4 bg-amber-500 rounded-t rotate-[-10deg]" />
              <div className="w-1.5 h-6 bg-red-600 rounded-t" />
              <div className="w-1 h-4 bg-amber-500 rounded-t rotate-[10deg]" />
            </div>

            {/* Asas Demoníacas Gigantes */}
            <div className="absolute -left-7 -top-2 w-7 h-10 bg-indigo-950 border border-purple-700 rounded-l-3xl rotate-[-15deg] opacity-90 shadow-lg" />
            <div className="absolute -right-7 -top-2 w-7 h-10 bg-indigo-950 border border-purple-700 rounded-r-3xl rotate-[15deg] opacity-90 shadow-lg" />

            {/* Rosto do Demônio */}
            <div 
              className="w-12 h-12 rounded-xl border border-indigo-500 flex flex-col items-center justify-around relative"
              style={{ 
                background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.secondary} 100%)`,
                boxShadow: '0 0 15px rgba(124, 58, 237, 0.4)'
              }}
            >
              {/* Olhos Vermelhos de Neon */}
              <div className="flex gap-4 mt-2">
                <div className="w-2.5 h-1.5 bg-red-500 rounded-full animate-pulse" style={{ boxShadow: '0 0 8px #ef4444' }} />
                <div className="w-2.5 h-1.5 bg-red-500 rounded-full animate-pulse" style={{ boxShadow: '0 0 8px #ef4444' }} />
              </div>

              {/* Sorriso Sombrio */}
              <div className="w-6 h-2 border-b-2 border-purple-400 rounded-b-full mb-1" />
            </div>
          </div>
        )}

      </div>

      {/* Sombra de Monstro */}
      <div className="w-14 h-2 bg-black/50 blur-[2px] rounded-full absolute -bottom-1" />
    </div>
  );
}

import React from 'react';

interface HeroSpriteProps {
  type: 'knight' | 'mage' | 'rogue';
  name: string;
  isAttacking?: boolean;
  isDamaged?: boolean;
  style?: React.CSSProperties;
}

export default function HeroSprite({ type, name, isAttacking, isDamaged, style }: HeroSpriteProps) {
  // Cores temáticas dos heróis
  const getColors = () => {
    switch (type) {
      case 'knight':
        return { primary: '#3b82f6', secondary: '#1d4ed8', glow: 'rgba(59, 130, 246, 0.5)' };
      case 'mage':
        return { primary: '#a855f7', secondary: '#6b21a8', glow: 'rgba(168, 85, 247, 0.5)' };
      case 'rogue':
        return { primary: '#10b981', secondary: '#047857', glow: 'rgba(16, 185, 129, 0.5)' };
    }
  };

  const colors = getColors();

  return (
    <div
      className={`relative w-16 h-20 flex flex-col items-center justify-end select-none transition-all duration-200 ${
        isAttacking ? 'scale-110 translate-x-4 z-30' : 'animate-hero-idle'
      }`}
      style={{
        filter: isDamaged ? 'brightness(1.5) sepia(1) saturate(5) hue-rotate(-50deg)' : 'none',
        ...style
      }}
    >
      {/* Nome do Herói Flutuando */}
      <span 
        className="absolute -top-6 text-[9px] font-semibold px-2 py-0.5 rounded bg-slate-950/80 border border-slate-700/50 text-slate-200 tracking-wider whitespace-nowrap"
        style={{ fontFamily: "var(--font-sans)" }}
      >
        {name}
      </span>

      {/* Corpo do Sprite (Desenho CSS Vetorial) */}
      <div className="relative w-12 h-14 flex flex-col items-center justify-end">
        
        {/* ARMA/EQUIPAMENTO */}
        {type === 'knight' && (
          <div 
            className="absolute -left-3 bottom-2 w-2 h-12 bg-slate-300 rounded-t border-t border-white origin-bottom rotate-[-25deg]"
            style={{ 
              boxShadow: `0 0 10px ${colors.glow}`,
              borderRight: '1px solid #94a3b8' 
            }}
          >
            {/* Guarda da Espada */}
            <div className="absolute bottom-2 -left-2 w-6 h-1 bg-amber-500 rounded" />
            {/* Punho */}
            <div className="absolute bottom-0 left-0 w-2 h-2 bg-amber-700 rounded-b" />
          </div>
        )}

        {type === 'mage' && (
          <div className="absolute -left-3 bottom-0 w-1.5 h-14 bg-amber-800 rounded">
            {/* Cristal Místico Flutuante */}
            <div 
              className="absolute -top-3 -left-1.5 w-4 h-4 bg-purple-400 rotate-45 animate-pulse"
              style={{ 
                boxShadow: `0 0 12px ${colors.primary}`,
                borderRadius: '2px'
              }}
            />
          </div>
        )}

        {type === 'rogue' && (
          <>
            {/* Adaga 1 */}
            <div 
              className="absolute -left-2.5 bottom-2 w-1.5 h-7 bg-emerald-300 rounded-t origin-bottom rotate-[-45deg]"
              style={{ boxShadow: `0 0 8px ${colors.glow}` }}
            >
              <div className="absolute bottom-0 w-3 h-1 bg-amber-600 -left-1" />
            </div>
            {/* Adaga 2 */}
            <div 
              className="absolute -right-2.5 bottom-2 w-1.5 h-7 bg-emerald-300 rounded-t origin-bottom rotate-[45deg]"
              style={{ boxShadow: `0 0 8px ${colors.glow}` }}
            >
              <div className="absolute bottom-0 w-3 h-1 bg-amber-600 -left-1" />
            </div>
          </>
        )}

        {/* CABEÇA */}
        <div 
          className="w-10 h-10 rounded-full border border-slate-700 relative flex items-center justify-center overflow-hidden"
          style={{ background: colors.primary }}
        >
          {/* Capuz / Cabelo */}
          {type === 'knight' && (
            <div className="absolute inset-0 bg-slate-400 rounded-t-full border-b border-slate-600 flex items-center justify-center">
              {/* Visor do Elmo */}
              <div className="w-8 h-2 bg-slate-900 rounded-sm mt-2 flex items-center justify-around">
                <div className="w-1 h-1 bg-red-500 rounded-full animate-ping" />
                <div className="w-1 h-1 bg-red-500 rounded-full animate-ping" />
              </div>
            </div>
          )}

          {type === 'mage' && (
            <div className="absolute inset-0 bg-purple-950 rounded-t-full">
              {/* Rosto Sombrio com Olhos Brilhantes */}
              <div className="absolute bottom-1 left-2 flex gap-3 mt-4">
                <div className="w-1.5 h-1.5 bg-yellow-300 rounded-full animate-pulse" />
                <div className="w-1.5 h-1.5 bg-yellow-300 rounded-full animate-pulse" />
              </div>
            </div>
          )}

          {type === 'rogue' && (
            <div className="absolute inset-0 bg-emerald-950 rounded-t-full flex flex-col items-center justify-center">
              {/* Máscara */}
              <div className="absolute bottom-0 w-full h-5 bg-emerald-800" />
              {/* Olhos Furtivos */}
              <div className="absolute bottom-5 left-2.5 flex gap-2">
                <div className="w-1.5 h-1 bg-emerald-300 rounded-full" />
                <div className="w-1.5 h-1 bg-emerald-300 rounded-full" />
              </div>
            </div>
          )}
        </div>

        {/* TRONCO / ARMADURA */}
        <div 
          className="w-8 h-7 rounded-t-lg border-x border-t border-slate-800 relative"
          style={{ background: colors.secondary }}
        >
          {/* Detalhes de Armadura */}
          {type === 'knight' && <div className="absolute top-1 left-2.5 w-3 h-3 bg-amber-500 rotate-45 rounded-sm" />}
          {type === 'mage' && <div className="absolute top-0.5 left-1.5 w-5 h-1 bg-indigo-300 rounded" />}
          {type === 'rogue' && <div className="absolute top-1 left-1.5 w-5 h-2 bg-slate-900 rounded-sm" />}
        </div>

        {/* PÉS / BOTAS */}
        <div className="flex gap-2 w-8 justify-around">
          <div className="w-3 h-2 bg-slate-900 rounded-b border-t border-slate-700" />
          <div className="w-3 h-2 bg-slate-900 rounded-b border-t border-slate-700" />
        </div>

      </div>

      {/* Sombra no Chão */}
      <div className="w-12 h-2 bg-black/40 blur-[2px] rounded-full absolute -bottom-1" />
    </div>
  );
}

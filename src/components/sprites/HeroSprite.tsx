import React from 'react';

interface HeroSpriteProps {
  type: 'knight' | 'mage' | 'rogue';
  name: string;
  isAttacking?: boolean;
  isDamaged?: boolean;
  style?: React.CSSProperties;
}

export default function HeroSprite({ type, name, isAttacking, isDamaged, style }: HeroSpriteProps) {


  return (
    <div
      className={`relative w-20 h-24 flex flex-col items-center justify-end select-none transition-all duration-200 ${
        isAttacking ? 'scale-110 translate-x-4 z-30' : 'animate-hero-idle'
      }`}
      style={{
        filter: isDamaged ? 'brightness(1.5) sepia(1) saturate(5) hue-rotate(-50deg)' : 'none',
        ...style
      }}
    >
      {/* Nome do Herói Flutuando */}
      <span 
        className="absolute -top-7 text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-950/90 border border-slate-700/60 text-slate-200 tracking-wider whitespace-nowrap shadow-md z-10"
        style={{ fontFamily: "var(--font-sans)" }}
      >
        {name}
      </span>

      {/* Corpo do Sprite (Desenho SVG Premium de Altíssima Fidelidade) */}
      <div className="relative w-18 h-20 flex items-center justify-center">
        {type === 'knight' && (
          <svg width="100%" height="100%" viewBox="0 0 60 70" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-[0_0_12px_rgba(59,130,246,0.65)]">
            <defs>
              <linearGradient id="knightArmor" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#cbd5e1" />
                <stop offset="40%" stopColor="#475569" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
              <linearGradient id="knightGold" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fbbf24" />
                <stop offset="50%" stopColor="#d97706" />
                <stop offset="100%" stopColor="#78350f" />
              </linearGradient>
              <linearGradient id="knightCape" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="60%" stopColor="#991b1b" />
                <stop offset="100%" stopColor="#450a0a" />
              </linearGradient>
              <linearGradient id="knightSword" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="50%" stopColor="#cbd5e1" />
                <stop offset="100%" stopColor="#475569" />
              </linearGradient>
              <filter id="swordGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="1.5" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>
            
            {/* Capa vermelha esvoaçante */}
            <path d="M 12 30 C 5 35, 2 55, 10 62 C 16 65, 22 60, 24 55 C 28 62, 38 65, 42 60 C 46 52, 45 35, 38 30 Z" fill="url(#knightCape)" />
            
            {/* Escudo rúnico de aço e ouro cruzado nas costas */}
            <g transform="translate(34, 28) rotate(15)">
              <path d="M 0 0 C 0 0, 10 0, 10 7 C 10 17, 0 22, 0 22 C 0 22, -10 17, -10 7 C -10 0, 0 0, 0 0 Z" fill="url(#knightArmor)" stroke="url(#knightGold)" strokeWidth="1.5" />
              <path d="M 0 3 L 0 17 M -6 9 L 6 9" stroke="url(#knightGold)" strokeWidth="1" opacity="0.75" />
              <circle cx="0" cy="9" r="2.5" fill="#3b82f6" stroke="#ffffff" strokeWidth="0.5" />
            </g>

            {/* Espada nas costas / empunhada dinamicamente à esquerda */}
            <g transform="translate(10, 10) rotate(-20)">
              {/* Lâmina com brilho azul */}
              <path d="M 6 0 L 9 5 L 8 40 L 4 40 L 3 5 Z" fill="url(#knightSword)" stroke="#60a5fa" strokeWidth="1" filter="url(#swordGlow)" />
              {/* Guarda da espada */}
              <rect x="0" y="40" width="12" height="3" rx="1.5" fill="url(#knightGold)" />
              {/* Punho */}
              <rect x="5" y="43" width="2" height="8" rx="0.5" fill="#78350f" />
              {/* Pomo */}
              <circle cx="6" cy="52" r="2" fill="url(#knightGold)" />
            </g>
            
            {/* Corpo / Armadura */}
            <path d="M 15 32 C 15 28, 35 28, 35 32 L 36 50 C 36 55, 14 55, 14 50 Z" fill="url(#knightArmor)" stroke="#1e293b" strokeWidth="1.5" />
            {/* Detalhe peitoral dourado */}
            <path d="M 21 34 L 25 30 L 29 34 L 25 42 Z" fill="url(#knightGold)" />
            
            {/* Ombros (Spaulders) */}
            <circle cx="14" cy="34" r="5" fill="url(#knightArmor)" stroke="#1e293b" strokeWidth="1" />
            <circle cx="36" cy="34" r="5" fill="url(#knightArmor)" stroke="#1e293b" strokeWidth="1" />
            
            {/* Cabeça / Elmo */}
            <circle cx="25" cy="22" r="11" fill="url(#knightArmor)" stroke="#1e293b" strokeWidth="1.5" />
            {/* Crista do Elmo vermelha */}
            <path d="M 21 12 C 21 4, 32 4, 30 12 Z" fill="#dc2626" />
            {/* Visor metálico escuro */}
            <path d="M 16 19 C 16 19, 25 16, 34 19 L 33 24 C 33 24, 25 26, 17 24 Z" fill="#090d16" stroke="#475569" strokeWidth="1" />
            {/* Olhos cianos brilhando */}
            <circle cx="21" cy="21.5" r="1.5" fill="#22d3ee" className="animate-pulse" />
            <circle cx="29" cy="21.5" r="1.5" fill="#22d3ee" className="animate-pulse" />
            
            {/* Pernas / Botas */}
            <rect x="17" y="52" width="5" height="12" rx="1.5" fill="#0f172a" stroke="#334155" />
            <rect x="28" y="52" width="5" height="12" rx="1.5" fill="#0f172a" stroke="#334155" />
            <path d="M 15 64 L 22 64 L 23 66 L 15 66 Z" fill="#02040a" />
            <path d="M 27 64 L 34 64 L 35 66 L 27 66 Z" fill="#02040a" />

            {/* Partículas de Brilho de Energia */}
            <circle cx="18" cy="46" r="0.8" fill="#60a5fa" className="animate-ping" />
            <circle cx="34" cy="52" r="0.6" fill="#93c5fd" className="animate-pulse" />
          </svg>
        )}

        {type === 'mage' && (
          <svg width="100%" height="100%" viewBox="0 0 60 70" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-[0_0_12px_rgba(168,85,247,0.65)]">
            <defs>
              <linearGradient id="mageRobe" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#d8b4fe" />
                <stop offset="50%" stopColor="#7e22ce" />
                <stop offset="100%" stopColor="#3b0764" />
              </linearGradient>
              <linearGradient id="mageGold" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="100%" stopColor="#a16207" />
              </linearGradient>
              <linearGradient id="mageStaff" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#92400e" />
                <stop offset="100%" stopColor="#451a03" />
              </linearGradient>
              <linearGradient id="crystalGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f5f3ff" />
                <stop offset="50%" stopColor="#c084fc" />
                <stop offset="100%" stopColor="#6b21a8" />
              </linearGradient>
              <filter id="crystalGlow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>
            
            {/* Báculo na mão esquerda / atrás */}
            <g transform="translate(10, 8)">
              {/* Cajado de madeira */}
              <rect x="3" y="10" width="3" height="52" rx="1" fill="url(#mageStaff)" />
              {/* Cabeça do cajado dourada */}
              <path d="M 0 6 C 0 0, 9 0, 9 6 C 9 12, 0 12, 0 6 Z" fill="url(#mageGold)" />
              {/* Cristal Ametista Flutuante */}
              <path d="M 4.5 -4 L 8 1 L 4.5 6 L 1 1 Z" fill="url(#crystalGrad)" filter="url(#crystalGlow)" className="animate-pulse" />
              {/* Órbita de Magia Arcano */}
              <circle cx="4.5" cy="0" r="9" stroke="#d8b4fe" strokeWidth="0.6" strokeDasharray="3 2" className="animate-spin-slow" />
              {/* Partículas flutuantes */}
              <circle cx="-1" cy="-6" r="0.8" fill="#f472b6" className="animate-ping" />
              <circle cx="10" cy="-2" r="0.6" fill="#a855f7" className="animate-pulse" />
            </g>
            
            {/* Túnica / Robe */}
            <path d="M 16 34 C 16 29, 36 29, 36 34 L 38 56 C 38 58, 14 58, 14 56 Z" fill="url(#mageRobe)" stroke="#3b0764" strokeWidth="1" />
            {/* Detalhe frontal túnica dourado */}
            <path d="M 23 32 L 27 32 L 29 56 L 21 56 Z" fill="url(#mageGold)" opacity="0.85" />
            
            {/* Ombreiras fluidas */}
            <path d="M 13 32 C 10 32, 16 42, 19 40 Z" fill="#581c87" />
            <path d="M 39 32 C 42 32, 36 42, 33 40 Z" fill="#581c87" />
            
            {/* Rosto Sombrio */}
            <circle cx="26" cy="24" r="9" fill="#02040a" />
            {/* Olhos ciano/amarelo mágicos brilhantes */}
            <circle cx="23" cy="24.5" r="1.5" fill="#facc15" className="animate-pulse" />
            <circle cx="29" cy="24.5" r="1.5" fill="#facc15" className="animate-pulse" />
            
            {/* Chapéu de Bruxo Majestic */}
            <path d="M 12 21 C 12 21, 26 19, 40 21 C 36 17, 34 14, 30 14 C 28 8, 36 4, 31 1 Z" fill="#2e1065" stroke="#581c87" strokeWidth="1.2" />
            {/* Faixa dourada no chapéu */}
            <path d="M 17 18 C 17 18, 26 16, 35 18 L 36 20 C 36 20, 26 18, 16 20 Z" fill="url(#mageGold)" />
            
            {/* Pés sapatinhos de elfo */}
            <path d="M 16 57 L 22 57 L 20 62 L 14 62 Z" fill="#1e1b4b" />
            <path d="M 30 57 L 36 57 L 38 62 L 32 62 Z" fill="#1e1b4b" />
          </svg>
        )}

        {type === 'rogue' && (
          <svg width="100%" height="100%" viewBox="0 0 60 70" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-[0_0_12px_rgba(16,185,129,0.65)]">
            <defs>
              <linearGradient id="rogueCloak" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#34d399" />
                <stop offset="50%" stopColor="#059669" />
                <stop offset="100%" stopColor="#064e3b" />
              </linearGradient>
              <linearGradient id="rogueLeather" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#78350f" />
                <stop offset="60%" stopColor="#451a03" />
                <stop offset="100%" stopColor="#18181b" />
              </linearGradient>
              <linearGradient id="daggerBlade" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#a7f3d0" />
                <stop offset="50%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#065f46" />
              </linearGradient>
              <filter id="poisonGlow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="1.5" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>
            
            {/* Adaga Esquerda (Furtiva) */}
            <g transform="translate(6, 32) rotate(-50)">
              <path d="M 3 0 L 5 3 L 4 20 L 2 20 L 1 3 Z" fill="url(#daggerBlade)" filter="url(#poisonGlow)" />
              <rect x="0" y="20" width="6" height="2" rx="0.5" fill="#d97706" />
              <rect x="2" y="22" width="2" height="5" fill="#451a03" />
              {/* Partículas de veneno gotejando */}
              <circle cx="3" cy="0" r="1.2" fill="#34d399" className="animate-ping" />
              <circle cx="3" cy="-3" r="0.8" fill="#6ee7b7" className="animate-pulse" />
            </g>
            
            {/* Adaga Direita (Ataque) */}
            <g transform="translate(48, 32) rotate(50)">
              <path d="M 3 0 L 5 3 L 4 20 L 2 20 L 1 3 Z" fill="url(#daggerBlade)" filter="url(#poisonGlow)" />
              <rect x="0" y="20" width="6" height="2" rx="0.5" fill="#d97706" />
              <rect x="2" y="22" width="2" height="5" fill="#451a03" />
              {/* Partículas de veneno gotejando */}
              <circle cx="3" cy="0" r="1.2" fill="#34d399" className="animate-ping" />
              <circle cx="3" cy="-3" r="0.8" fill="#6ee7b7" className="animate-pulse" />
            </g>
            
            {/* Corpo / Armadura de couro com cintas cruzadas */}
            <path d="M 17 34 C 17 30, 35 30, 35 34 L 36 54 C 36 57, 16 57, 16 54 Z" fill="url(#rogueLeather)" stroke="#090d16" strokeWidth="1.5" />
            {/* Cintas cruzadas */}
            <path d="M 18 36 L 34 52 M 34 36 L 18 52" stroke="#d97706" strokeWidth="1.2" opacity="0.85" />
            
            {/* Capa verde que desce pelas laterais */}
            <path d="M 15 32 C 10 36, 12 55, 14 60 L 17 34 Z" fill="url(#rogueCloak)" />
            <path d="M 37 32 C 42 36, 40 55, 38 60 L 35 34 Z" fill="url(#rogueCloak)" />
            
            {/* Rosto Sombrio de Assassino */}
            <circle cx="26" cy="23" r="8.5" fill="#090503" />
            {/* Máscara de pano cobrindo boca */}
            <path d="M 18 24 C 18 24, 26 31, 34 24 L 32 19 C 32 19, 26 19, 20 19 Z" fill="#064e3b" />
            {/* Olhos esmeralda cintilantes */}
            <path d="M 20 20 L 23 21" stroke="#34d399" strokeWidth="1.5" className="animate-pulse" />
            <path d="M 29 20 L 26 21" stroke="#34d399" strokeWidth="1.5" className="animate-pulse" />
            
            {/* Capum verde-escuro arredondado cobrindo a testa */}
            <path d="M 16 22 C 16 11, 36 11, 36 22 C 34 16, 28 15, 26 16 C 24 15, 18 16, 16 22 Z" fill="url(#rogueCloak)" stroke="#022c22" strokeWidth="1.2" />
            
            {/* Pernas de ninja escuras */}
            <rect x="18" y="54" width="4" height="10" rx="1" fill="#0c0a09" />
            <rect x="29" y="54" width="4" height="10" rx="1" fill="#0c0a09" />
          </svg>
        )}
      </div>

      {/* Pedestal de Aura Mágica no Chão */}
      {type === 'knight' && (
        <div className="w-16 h-3 bg-blue-500/20 blur-[1px] rounded-full absolute -bottom-1 border border-blue-400/40 animate-pulse flex items-center justify-center">
          <div className="w-11 h-1.5 bg-blue-400/35 rounded-full blur-[1px]" />
        </div>
      )}
      {type === 'mage' && (
        <div className="w-16 h-3 bg-purple-500/20 blur-[1px] rounded-full absolute -bottom-1 border border-purple-400/40 animate-pulse flex items-center justify-center">
          <div className="w-11 h-1.5 bg-purple-400/35 rounded-full blur-[1px]" />
        </div>
      )}
      {type === 'rogue' && (
        <div className="w-16 h-3 bg-emerald-500/20 blur-[1px] rounded-full absolute -bottom-1 border border-emerald-400/40 animate-pulse flex items-center justify-center">
          <div className="w-11 h-1.5 bg-emerald-400/35 rounded-full blur-[1px]" />
        </div>
      )}
    </div>om-1" />
    </div>
  );
}

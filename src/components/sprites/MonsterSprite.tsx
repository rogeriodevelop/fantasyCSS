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

  const hpPercent = Math.max(0, (hp / maxHp) * 100);

  return (
    <div
      className={`relative w-20 h-24 flex flex-col items-center justify-end select-none transition-all duration-200 ${
        isDamaged ? 'animate-monster-damaged' : 'animate-monster-idle'
      }`}
      style={{
        filter: isDamaged ? 'brightness(1.6) sepia(1) saturate(6) hue-rotate(-50deg) drop-shadow(0 0 15px rgba(239,68,68,0.8))' : 'none',
        ...style
      }}
    >
      {/* Nome e Vida do Monstro */}
      <div className="absolute -top-12 flex flex-col items-center gap-1.5 w-24 z-10">
        <span 
          className="text-[9px] font-bold text-red-100 tracking-wider whitespace-nowrap bg-slate-950/95 px-2 py-0.5 border border-red-800/60 rounded shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          {name}
        </span>
        {/* Barra de HP de Alta Fidelidade (Dreno Duplo) */}
        <div className="relative w-20 h-2.5 bg-slate-950 border border-slate-600/70 rounded-full shadow-[inset_0_1px_3px_rgba(0,0,0,0.8)] overflow-hidden p-[1px]">
          {/* Barra de Trás (Dreno Lento Amarelo) */}
          <div 
            className="absolute top-[1px] left-[1px] bottom-[1px] bg-yellow-500/80 rounded-full transition-all duration-700 ease-out"
            style={{ width: `calc(${hpPercent}% - 2px)` }}
          />
          {/* Barra da Frente (Dreno Rápido Vermelho) */}
          <div 
            className="absolute top-[1px] left-[1px] bottom-[1px] bg-gradient-to-r from-red-700 via-red-500 to-rose-400 rounded-full transition-all duration-250 ease-out shadow-[0_0_4px_rgba(239,68,68,0.5)]"
            style={{ width: `calc(${hpPercent}% - 2px)` }}
          />
        </div>
      </div>


      {/* Corpo do Monstro (Desenho SVG Premium de Altíssima Fidelidade) */}
      <div className="relative w-18 h-20 flex items-center justify-center">
        
        {type === 'slime' && (
          <svg width="100%" height="100%" viewBox="0 0 60 70" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-[0_4px_10px_rgba(34,197,94,0.45)]">
            <defs>
              <radialGradient id="slimeGrad" cx="30%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#4ade80" />
                <stop offset="60%" stopColor="#16a34a" />
                <stop offset="100%" stopColor="#14532d" />
              </radialGradient>
            </defs>
            
            {/* Corpo Gelatinoso principal */}
            <path d="M 30 12 C 12 12, 6 28, 6 46 C 6 58, 14 62, 30 62 C 46 62, 54 58, 54 46 C 54 28, 48 12, 30 12 Z" fill="url(#slimeGrad)" />
            
            {/* Brilho da luz (Highlight) */}
            <ellipse cx="22" cy="24" rx="8" ry="4" fill="#ffffff" opacity="0.3" transform="rotate(-15, 22, 24)" />
            
            {/* Reflexo gelatinoso inferior */}
            <path d="M 12 52 C 18 58, 42 58, 48 52 C 42 56, 18 56, 12 52 Z" fill="#ffffff" opacity="0.2" />
            
            {/* Bolhas internas translúcidas */}
            <circle cx="16" cy="48" r="2" fill="#ffffff" opacity="0.4" />
            <circle cx="44" cy="40" r="3" fill="#ffffff" opacity="0.3" />
            <circle cx="40" cy="50" r="1.5" fill="#ffffff" opacity="0.5" />
            <circle cx="20" cy="38" r="2.5" fill="#ffffff" opacity="0.2" />
            
            {/* Olhos fofos de cartoon */}
            <circle cx="23" cy="38" r="3" fill="#ffffff" />
            <circle cx="23" cy="38" r="1.5" fill="#0f172a" />
            <circle cx="24" cy="37" r="0.7" fill="#ffffff" />
            
            <circle cx="37" cy="38" r="3" fill="#ffffff" />
            <circle cx="37" cy="38" r="1.5" fill="#0f172a" />
            <circle cx="38" cy="37" r="0.7" fill="#ffffff" />
            
            {/* Sorriso simpático com língua fofa */}
            <path d="M 28 44 C 28 47, 32 47, 32 44" stroke="#064e3b" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M 28.5 44.5 C 28.5 48, 31.5 48, 31.5 44.5 Z" fill="#fb7185" />
            
            {/* Bochechas rosadas */}
            <ellipse cx="17" cy="42" rx="2.5" ry="1.5" fill="#f43f5e" opacity="0.5" />
            <ellipse cx="43" cy="42" rx="2.5" ry="1.5" fill="#f43f5e" opacity="0.5" />
          </svg>
        )}

        {type === 'goblin' && (
          <svg width="100%" height="100%" viewBox="0 0 60 70" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-[0_4px_10px_rgba(132,204,22,0.45)]">
            <defs>
              <linearGradient id="goblinSkin" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#a3e635" />
                <stop offset="60%" stopColor="#65a30d" />
                <stop offset="100%" stopColor="#3f6212" />
              </linearGradient>
              <linearGradient id="goblinLeather" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#78350f" />
                <stop offset="100%" stopColor="#451a03" />
              </linearGradient>
              <linearGradient id="goblinGold" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fbbf24" />
                <stop offset="100%" stopColor="#d97706" />
              </linearGradient>
            </defs>
            
            {/* Orelha esquerda pontuda gigante */}
            <path d="M 20 22 C 10 18, 2 12, 1 18 C 0 24, 15 28, 20 25 Z" fill="url(#goblinSkin)" stroke="#3f6212" strokeWidth="0.8" />
            
            {/* Orelha direita pontuda gigante */}
            <path d="M 40 22 C 50 18, 58 12, 59 18 C 60 24, 45 28, 40 25 Z" fill="url(#goblinSkin)" stroke="#3f6212" strokeWidth="0.8" />
            
            {/* Brincos de ouro rústico nas pontas das orelhas */}
            <circle cx="2" cy="18" r="1.8" fill="none" stroke="url(#goblinGold)" strokeWidth="1.2" />
            <circle cx="58" cy="18" r="1.8" fill="none" stroke="url(#goblinGold)" strokeWidth="1.2" />
            
            {/* Corpo / Colete de couro */}
            <path d="M 18 36 C 18 36, 30 32, 42 36 L 43 56 C 43 56, 30 58, 17 56 Z" fill="url(#goblinLeather)" stroke="#27272a" />
            {/* Gola rasgada */}
            <path d="M 22 35 L 30 42 L 38 35 L 30 32 Z" fill="#b45309" />
            
            {/* Braço direito verde segurando a adaga com espinhos */}
            <path d="M 40 38 Q 46 38, 46 44" stroke="url(#goblinSkin)" strokeWidth="4.5" strokeLinecap="round" />
            <circle cx="46" cy="44" r="2" fill="url(#goblinSkin)" stroke="#3f6212" strokeWidth="0.5" />
            
            {/* Adaga espinhosa na mão */}
            <g transform="translate(46, 44) rotate(35)">
              {/* Lâmina escura */}
              <path d="M -1.5 -2 L 1.5 -2 L 2 -16 L 0 -20 L -2 -16 Z" fill="#64748b" stroke="#334155" strokeWidth="0.8" />
              {/* Espinhos */}
              <path d="M 1.5 -6 L 3.5 -5 L 1.5 -8" fill="#cbd5e1" stroke="#334155" strokeWidth="0.5" />
              <path d="M -1.5 -10 L -3.5 -11 L -1.5 -12" fill="#cbd5e1" stroke="#334155" strokeWidth="0.5" />
              {/* Guarda */}
              <rect x="-3" y="-2" width="6" height="2" fill="url(#goblinGold)" />
              {/* Cabo */}
              <rect x="-0.8" y="0" width="1.6" height="5" fill="#451a03" />
            </g>
            
            {/* Cabeça do Goblin */}
            <circle cx="30" cy="24" r="10" fill="url(#goblinSkin)" stroke="#3f6212" strokeWidth="1" />
            
            {/* Nariz pontudo clássico */}
            <path d="M 30 22 L 27 28 L 33 28 Z" fill="url(#goblinSkin)" stroke="#3f6212" strokeWidth="0.5" />
            
            {/* Olhos maliciosos amarelos */}
            <path d="M 21 21 C 21 21, 25 18, 27 21" stroke="#3f6212" strokeWidth="1.5" />
            <circle cx="24" cy="22.5" r="1.5" fill="#eab308" />
            <circle cx="24" cy="22.5" r="0.5" fill="#000000" />
            
            <path d="M 39 21 C 39 21, 35 18, 33 21" stroke="#3f6212" strokeWidth="1.5" />
            <circle cx="36" cy="22.5" r="1.5" fill="#eab308" />
            <circle cx="36" cy="22.5" r="0.5" fill="#000000" />
            
            {/* Sorriso malicioso com presas */}
            <path d="M 24 29 C 24 33, 36 33, 36 29 Z" fill="#451a03" />
            {/* Presas brancas */}
            <path d="M 26 29 L 27 31 L 28 29 Z" fill="#ffffff" />
            <path d="M 34 29 L 33 31 L 32 29 Z" fill="#ffffff" />
            
            {/* Pernas do Goblin */}
            <rect x="22" y="55" width="4" height="8" rx="1" fill="#3f6212" />
            <rect x="34" y="55" width="4" height="8" rx="1" fill="#3f6212" />
          </svg>
        )}

        {type === 'golem' && (
          <svg width="100%" height="100%" viewBox="0 0 60 70" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-[0_4px_12px_rgba(100,116,139,0.55)]">
            <defs>
              <linearGradient id="golemStone" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#64748b" />
                <stop offset="60%" stopColor="#334155" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
              <linearGradient id="golemRune" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22d3ee" />
                <stop offset="100%" stopColor="#0891b2" />
              </linearGradient>
              <filter id="runeGlow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="2" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>
            
            {/* Tronco de rochas */}
            <path d="M 12 30 C 12 24, 48 24, 48 30 L 44 54 C 44 58, 16 58, 16 54 Z" fill="url(#golemStone)" stroke="#1e293b" strokeWidth="2" />
            
            {/* Ombros de pedra maciços */}
            <rect x="6" y="26" width="10" height="10" rx="2" fill="url(#golemStone)" stroke="#1e293b" strokeWidth="1.5" />
            <rect x="44" y="26" width="10" height="10" rx="2" fill="url(#golemStone)" stroke="#1e293b" strokeWidth="1.5" />
            
            {/* Rachaduras e Runa elemental ciano brilhando em pulsação rúnica */}
            <g className="animate-golem-runes">
              <path d="M 18 36 L 25 39 L 22 46" stroke="#22d3ee" strokeWidth="1.2" filter="url(#runeGlow)" />
              <path d="M 42 34 L 38 42 L 40 48" stroke="#22d3ee" strokeWidth="1.2" filter="url(#runeGlow)" />
              
              {/* Runa elemental no centro do peito */}
              <path d="M 30 34 L 35 40 L 30 46 L 25 40 Z" fill="url(#golemRune)" filter="url(#runeGlow)" stroke="#e0f7fa" strokeWidth="0.5" />
              <circle cx="30" cy="40" r="1.5" fill="#ffffff" />
            </g>
            
            {/* Cabeça de bloco de pedra */}
            <rect x="22" y="12" width="16" height="14" rx="2" fill="url(#golemStone)" stroke="#1e293b" strokeWidth="1.5" />
            
            {/* Olhos Rúnicos brilhantes retangulares */}
            <rect x="25" y="16" width="4" height="2" rx="0.5" fill="#22d3ee" filter="url(#runeGlow)" className="animate-pulse" />
            <rect x="31" y="16" width="4" height="2" rx="0.5" fill="#22d3ee" filter="url(#runeGlow)" className="animate-pulse" />
            
            {/* Pernas pesadas de pedra */}
            <rect x="18" y="54" width="8" height="10" rx="2" fill="url(#golemStone)" stroke="#1e293b" />
            <rect x="34" y="54" width="8" height="10" rx="2" fill="url(#golemStone)" stroke="#1e293b" />
          </svg>
        )}

        {type === 'dragon' && (
          <svg width="100%" height="100%" viewBox="0 0 60 70" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-[0_4px_12px_rgba(239,68,68,0.55)]">
            <defs>
              <linearGradient id="dragonScales" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f87171" />
                <stop offset="60%" stopColor="#b91c1c" />
                <stop offset="100%" stopColor="#7f1d1d" />
              </linearGradient>
              <linearGradient id="dragonGold" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fbbf24" />
                <stop offset="100%" stopColor="#d97706" />
              </linearGradient>
              <linearGradient id="dragonWing" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#450a0a" />
                <stop offset="100%" stopColor="#1c0000" />
              </linearGradient>
            </defs>
            
            {/* Asas gigantes articuladas com animação de batimento de asas */}
            <path d="M 20 30 C 10 20, 1 12, 0 25 C -1 35, 12 45, 20 40 Z" fill="url(#dragonWing)" stroke="#991b1b" strokeWidth="1" className="animate-wing-left" />
            <path d="M 40 30 C 50 20, 59 12, 60 25 C 61 35, 48 45, 40 40 Z" fill="url(#dragonWing)" stroke="#991b1b" strokeWidth="1" className="animate-wing-right" />
            
            {/* Rabo espinhoso aparecendo à direita */}
            <path d="M 38 52 C 45 52, 52 48, 54 42 C 55 38, 52 36, 48 38 Z" fill="url(#dragonScales)" stroke="#7f1d1d" />
            <path d="M 48 38 L 51 35 L 50 39" fill="url(#dragonGold)" />
            <path d="M 52 42 L 55 40 L 53 44" fill="url(#dragonGold)" />
            
            {/* Tronco de escamas */}
            <path d="M 18 34 C 18 28, 42 28, 42 34 L 40 54 C 40 58, 20 58, 20 54 Z" fill="url(#dragonScales)" stroke="#7f1d1d" strokeWidth="1.5" />
            {/* Detalhe do peito amarelo-dourado escamado */}
            <path d="M 26 34 C 26 34, 30 42, 34 34 L 33 50 C 33 50, 30 54, 27 50 Z" fill="url(#dragonGold)" opacity="0.8" />
            
            {/* Chifres majestosos dourados */}
            <path d="M 23 15 C 23 8, 17 2, 14 1 C 15 6, 21 11, 23 14 Z" fill="url(#dragonGold)" />
            <path d="M 37 15 C 37 8, 43 2, 46 1 C 45 6, 39 11, 37 14 Z" fill="url(#dragonGold)" />
            
            {/* Cabeça feroz */}
            <path d="M 20 18 C 20 12, 40 12, 40 18 L 38 32 C 38 32, 30 35, 22 32 Z" fill="url(#dragonScales)" stroke="#7f1d1d" strokeWidth="1.5" />
            
            {/* Olhos amarelados sinistros de réptil */}
            <polygon points="23,20 28,21 26,23 22,22" fill="#facc15" />
            <polygon points="37,20 32,21 34,23 38,22" fill="#facc15" />
            <line x1="25" y1="20" x2="24" y2="23" stroke="#000000" strokeWidth="0.8" />
            <line x1="35" y1="20" x2="36" y2="23" stroke="#000000" strokeWidth="0.8" />
            
            {/* Dentes afiados aparecendo na mandíbula */}
            <path d="M 22 31 L 24 29 L 26 31 L 28 29 L 30 31 L 32 29 L 34 31 L 36 29 L 38 31" stroke="#ffffff" strokeWidth="1" />
            
            {/* Pernas de réptil e garras douradas cintilantes */}
            <g>
              <rect x="20" y="54" width="5" height="8" rx="1" fill="#991b1b" stroke="#7f1d1d" />
              {/* Garras esquerdas */}
              <path d="M 20 62 L 18 64 L 21 62 L 23 64 L 25 62" stroke="url(#dragonGold)" strokeWidth="1.2" strokeLinecap="round" className="animate-pulse" />
              
              <rect x="35" y="54" width="5" height="8" rx="1" fill="#991b1b" stroke="#7f1d1d" />
              {/* Garras direitas */}
              <path d="M 35 62 L 33 64 L 36 62 L 38 64 L 40 62" stroke="url(#dragonGold)" strokeWidth="1.2" strokeLinecap="round" className="animate-pulse" />
            </g>
          </svg>
        )}

        {type === 'boss' && (
          <svg width="100%" height="100%" viewBox="0 0 60 70" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-[0_0_12px_rgba(124,58,237,0.55)]">
            <defs>
              <linearGradient id="bossSkin" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#4c1d95" />
                <stop offset="50%" stopColor="#1e1b4b" />
                <stop offset="100%" stopColor="#090514" />
              </linearGradient>
              <linearGradient id="bossGlow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fb7185" />
                <stop offset="100%" stopColor="#e11d48" />
              </linearGradient>
              <linearGradient id="bossHorn" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
              <linearGradient id="fireCrown" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#ef4444" opacity="0.2" />
              </linearGradient>
              <radialGradient id="darkOrb" cx="30%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#e9d5ff" />
                <stop offset="40%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#3b0764" />
              </radialGradient>
              <filter id="neonEyeGlow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="1.5" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>
            
            {/* Asas góticas demoníacas com batimento de asas */}
            <path d="M 18 30 C 8 15, -4 10, -5 28 C -6 45, 10 52, 18 45 Z" fill="#090514" stroke="#4c1d95" strokeWidth="1.5" className="animate-wing-left" />
            <path d="M 42 30 C 52 15, 64 10, 65 28 C 66 45, 50 52, 42 45 Z" fill="#090514" stroke="#4c1d95" strokeWidth="1.5" className="animate-wing-right" />
            
            {/* Orbes de matéria escura orbitando continuamente */}
            <circle cx="30" cy="35" r="4.5" fill="url(#darkOrb)" filter="url(#neonEyeGlow)" className="animate-boss-orb-1" />
            <circle cx="30" cy="35" r="4.5" fill="url(#darkOrb)" filter="url(#neonEyeGlow)" className="animate-boss-orb-2" />
            
            {/* Coroa de Fogo flutuando aprimorada com núcleo brilhante */}
            <g transform="translate(18, -2)" className="animate-pulse">
              {/* Fogo externo */}
              <path d="M 0 12 L 4 2 L 8 9 L 12 0 L 16 9 L 20 2 L 24 12 Z" fill="url(#fireCrown)" filter="url(#neonEyeGlow)" opacity="0.9" />
              {/* Núcleo brilhante interno */}
              <path d="M 2 12 L 5 5 L 8 10 L 12 3 L 16 10 L 19 5 L 22 12 Z" fill="#fef08a" opacity="0.8" />
            </g>
            
            {/* Tronco majestoso */}
            <path d="M 16 32 C 16 26, 44 26, 44 32 L 42 56 C 42 60, 18 60, 18 56 Z" fill="url(#bossSkin)" stroke="#7c3aed" strokeWidth="1.5" />
            {/* Placa de armadura com gema rubi */}
            <path d="M 24 32 L 36 32 L 33 46 L 27 46 Z" fill="#1e1b4b" stroke="#7c3aed" strokeWidth="1" />
            <circle cx="30" cy="38" r="3" fill="#f43f5e" filter="url(#neonEyeGlow)" />
            
            {/* Chifres curvados demoníacos */}
            <path d="M 22 16 C 22 10, 14 6, 8 8 C 11 12, 17 15, 22 16 Z" fill="url(#bossHorn)" stroke="#090514" strokeWidth="1" />
            <path d="M 38 16 C 38 10, 46 6, 52 8 C 49 12, 43 15, 38 16 Z" fill="url(#bossHorn)" stroke="#090514" strokeWidth="1" />
            
            {/* Cabeça do Lorde Demônio */}
            <path d="M 21 16 C 21 10, 39 10, 39 16 L 37 31 C 37 31, 30 35, 23 31 Z" fill="url(#bossSkin)" stroke="#7c3aed" strokeWidth="1.5" />
            
            {/* Olhos vermelhos brilhantes em neon */}
            <polygon points="24,19 28,20 27,22 23,21" fill="#ef4444" filter="url(#neonEyeGlow)" className="animate-pulse" />
            <polygon points="36,19 32,20 33,22 37,21" fill="#ef4444" filter="url(#neonEyeGlow)" className="animate-pulse" />
            
            {/* Sorriso malévolo */}
            <path d="M 26 27 C 26 30, 34 30, 34 27" stroke="#fb7185" strokeWidth="1.5" strokeLinecap="round" />
            
            {/* Pernas sombrias */}
            <rect x="20" y="56" width="6" height="8" rx="1.5" fill="#090514" stroke="#4c1d95" />
            <rect x="34" y="56" width="6" height="8" rx="1.5" fill="#090514" stroke="#4c1d95" />
          </svg>
        )}
      </div>

      {/* Pedestal de Aura Sombria no Chão */}
      <div className="w-16 h-3 bg-red-600/20 blur-[1px] rounded-full absolute -bottom-1 border border-red-500/40 animate-pulse flex items-center justify-center">
        <div className="w-11 h-1.5 bg-red-500/35 rounded-full blur-[1px]" />
      </div>
    </div>
  );
}

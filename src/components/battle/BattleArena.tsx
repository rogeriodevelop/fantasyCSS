import { useEffect, useRef, useState } from 'react';
import { Shield, Sparkles, Sword } from 'lucide-react';
import { type Level } from '../../data/levels';
import HeroSprite from '../sprites/HeroSprite';
import MonsterSprite from '../sprites/MonsterSprite';

interface BattleArenaProps {
  level: Level;
  userCode: string;
  onSuccess: () => void;
  isAttacking: boolean;
  isMonsterDamaged: boolean;
  damagePopup: { show: boolean; text: string } | null;
}

export default function BattleArena({
  level,
  userCode,
  onSuccess,
  isAttacking,
  isMonsterDamaged,
  damagePopup
}: BattleArenaProps) {
  const sandboxRef = useRef<HTMLDivElement>(null);
  const targetsRef = useRef<HTMLDivElement>(null);
  const [compiledCSS, setCompiledCSS] = useState('');

  // Compilar e escopar o CSS do usuário de forma segura
  useEffect(() => {
    try {
      let css = '';
      const cleanCode = userCode.trim();

      if (cleanCode.includes('{')) {
        // Usuário está declarando seletores cheios (Ex: Níveis 26 e 27)
        // Escopa as classes .plataforma, .hero-element e ids #herói- para rodar apenas na arena sandbox
        css = cleanCode
          .replace(/\.plataforma/g, '#arena-batalha-sandbox .plataforma')
          .replace(/\.hero-element/g, '#arena-batalha-sandbox .hero-element')
          .replace(/#herói-cavaleiro/g, '#arena-batalha-sandbox #herói-cavaleiro')
          .replace(/#herói-maga/g, '#arena-batalha-sandbox #herói-maga')
          .replace(/#herói-ladra/g, '#arena-batalha-sandbox #herói-ladra');
      } else {
        // Usuário digitando apenas propriedades de estilo (comum)
        // Mapeamos o seletor místico do nível
        const mappedSelector = level.selector
          .replace('#arena-batalha', '#arena-batalha-sandbox')
          .replace('#herói-cavaleiro', '#arena-batalha-sandbox #herói-cavaleiro')
          .replace('#herói-maga', '#arena-batalha-sandbox #herói-maga')
          .replace('#herói-ladra', '#arena-batalha-sandbox #herói-ladra');

        css = `${mappedSelector} { ${cleanCode} }`;
      }

      setCompiledCSS(css);
    } catch (e) {
      console.warn("Erro ao compilar CSS:", e);
    }
  }, [userCode, level]);

  // Verificar colisão física real (Centro a Centro) entre Heróis e Alvos
  useEffect(() => {
    const checkVictory = () => {
      if (!sandboxRef.current || !targetsRef.current) return;

      const targetElements = targetsRef.current.children;
      const heroElements = sandboxRef.current.querySelectorAll('.hero-element');

      if (targetElements.length === 0 || heroElements.length === 0) return;

      // Tratamento especial para o nível 26 (:nth-child)
      if (level.id === 26) {
        const selectedEven = sandboxRef.current.querySelectorAll('.plataforma:nth-child(even)');
        // Se as duas plataformas pares estiverem ativas e customizadas com cor, concede vitória
        if (selectedEven.length === 2) {
          const hasStyle = Array.from(selectedEven).some((el) => {
            const bg = window.getComputedStyle(el).backgroundColor;
            return bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent';
          });
          if (hasStyle) {
            onSuccess();
            return;
          }
        }
      }

      // Tratamento especial para o nível 27 (pseudo-elementos ::before)
      if (level.id === 27) {
        const knightEl = sandboxRef.current.querySelector('#herói-cavaleiro');
        if (knightEl) {
          const beforeContent = window.getComputedStyle(knightEl, '::before').content;
          if (beforeContent && beforeContent !== 'none' && beforeContent !== '""') {
            onSuccess();
            return;
          }
        }
      }

      // Validador padrão por colisor híbrido (pixels ou percentagem)
      let allTargetsMet = true;

      for (let i = 0; i < level.targets.length; i++) {
        const target = level.targets[i];
        const targetEl = document.getElementById(`target-${target.id}`);
        if (!targetEl) {
          allTargetsMet = false;
          continue;
        }

        const tRect = targetEl.getBoundingClientRect();
        const tCenterX = tRect.left + tRect.width / 2;
        const tCenterY = tRect.top + tRect.height / 2;

        let targetOverlapped = false;

        heroElements.forEach((heroEl) => {
          const hRect = heroEl.getBoundingClientRect();
          const hCenterX = hRect.left + hRect.width / 2;
          const hCenterY = hRect.top + hRect.height / 2;

          // 1. Distância Euclidiana em Pixels (ideal para telas pequenas ou alvos próximos)
          const dxPx = tCenterX - hCenterX;
          const dyPx = tCenterY - hCenterY;
          const distancePx = Math.sqrt(dxPx * dxPx + dyPx * dyPx);

          // 2. Distância Euclidiana em Percentagem do Sandbox (ideal para escalas responsivas em telas grandes)
          const sandboxRect = sandboxRef.current!.getBoundingClientRect();
          const dxPct = ((tCenterX - hCenterX) / sandboxRect.width) * 100;
          const dyPct = ((tCenterY - hCenterY) / sandboxRect.height) * 100;
          const distancePct = Math.sqrt(dxPct * dxPct + dyPct * dyPct);

          // Tolerância física robusta: 42px ou 9% de desvio relativo do contêiner
          if (distancePx <= 42 || distancePct <= 9) {
            targetOverlapped = true;
          }
        });

        if (!targetOverlapped) {
          allTargetsMet = false;
        }
      }

      if (allTargetsMet) {
        onSuccess();
      }
    };

    // Atraso de 400ms para aguardar renderizações e transições físicas do CSS
    const timeout = setTimeout(checkVictory, 400);
    return () => clearTimeout(timeout);
  }, [compiledCSS, level, onSuccess]);

  return (
    <div className="w-full flex flex-col gap-3">
      
      {/* Folha de estilos inline dinâmica e escopada na arena */}
      <style>{compiledCSS}</style>

      {/* Título da Masmorra */}
      <div className="flex items-center justify-between px-2 select-none">
        <span 
          className="text-amber-500/80 text-[10px] font-bold tracking-widest uppercase flex items-center gap-1"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <Shield className="w-3.5 h-3.5" /> REINO: {level.category}
        </span>
        <span className="text-slate-500 text-[10px] font-bold font-mono">
          STATUS: PRONTO PARA COMBATE
        </span>
      </div>

      {/* Palco Físico da Arena de Combate */}
      <div className="w-full h-80 relative rounded-2xl border-2 border-slate-800 bg-slate-950 overflow-hidden shadow-2xl">
        
        {/* Camada de Fundo Retrô de Fantasia */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900/80 via-slate-950 to-black pointer-events-none" />
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

        {/* Camada de Alvos (Monstros/Runas esperando no alvo) */}
        <div 
          ref={targetsRef}
          id="arena-batalha-targets" 
          className="absolute inset-0 z-10 pointer-events-none"
          style={level.targetContainerStyle}
        >
          {level.targets.map((target) => (
            <div
              key={target.id}
              id={`target-${target.id}`}
              className="absolute transition-all duration-300"
              style={{
                left: `${target.x}%`,
                top: `${target.y}%`,
                transform: 'translate(-50%, -50%)',
                ...((target.style ? { gridColumn: 'auto', gridRow: 'auto' } : {}) as any)
              }}
            >
              {/* Círculo do Alvo Rúnico Brilhante e Místico */}
              <div className="relative w-16 h-16 flex items-center justify-center">
                <div className="absolute w-16 h-16 rounded-full border-2 border-dashed border-red-500/50 animate-spin-slow shadow-[0_0_12px_rgba(239,68,68,0.2)]" />
                <div className="absolute w-12 h-12 rounded-full border border-double border-red-600/40 animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.3)]" />
                <div className="absolute w-9 h-9 rounded-full bg-gradient-to-br from-red-950/60 to-slate-900 border border-red-500/40 flex items-center justify-center animate-pulse">
                  <Sparkles className="w-4 h-4 text-red-400 drop-shadow-[0_0_4px_#ef4444]" />
                </div>

                {/* Monstro Acoplado sobre o Alvo */}
                <MonsterSprite
                  type={target.type}
                  name={target.name}
                  hp={target.hp}
                  maxHp={target.hp}
                  isDamaged={isMonsterDamaged}
                  style={{ position: 'absolute', bottom: '0px' }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Camada do Usuário (Heróis sob influência do CSS compilado) */}
        <div
          ref={sandboxRef}
          id="arena-batalha-sandbox"
          className="w-full h-full relative"
          style={level.arenaStyle}
        >
          {level.heroes.map((hero) => (
            <div
              key={hero.id}
              id={
                hero.type === 'knight'
                  ? 'herói-cavaleiro'
                  : hero.type === 'mage'
                  ? 'herói-maga'
                  : 'herói-ladra'
              }
              className="hero-element plataforma flex items-center justify-center transition-all duration-300 relative w-16 h-20"
              style={
                hero.style
                  ? (Object.fromEntries(
                      hero.style
                        .split(';')
                        .filter(Boolean)
                        .map((s) => s.split(':').map((x) => x.trim()))
                    ) as any)
                  : undefined
              }
            >
              <HeroSprite
                type={hero.type}
                name={hero.name}
                isAttacking={isAttacking}
                isDamaged={false}
              />
            </div>
          ))}
        </div>

        {/* Animação Física de Combate: Efeitos Especiais de Ataques */}
        {isAttacking && (
          <div className="absolute inset-0 z-30 pointer-events-none flex items-center justify-center animate-fade-in">
            {level.id % 2 === 0 ? (
              // Corte de Espada
              <div className="sword-slash w-40 h-8 bg-gradient-to-r from-transparent via-cyan-400 to-transparent rotate-[30deg] relative flex items-center justify-center">
                <Sword className="w-6 h-6 text-cyan-200 -rotate-[30deg] animate-pulse" />
              </div>
            ) : (
              // Bola de Fogo Arcana
              <div className="w-12 h-12 bg-amber-500 rounded-full animate-ping flex items-center justify-center relative shadow-[0_0_15px_#f59e0b]">
                <div className="w-6 h-6 bg-red-600 rounded-full animate-pulse" />
              </div>
            )}
          </div>
        )}

        {/* Popup de Dano Clássico RPG de 16-Bits */}
        {damagePopup && damagePopup.show && (
          <div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 damage-popup font-bold text-red-500 text-lg md:text-xl drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] tracking-wider"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            {damagePopup.text}
          </div>
        )}

      </div>
    </div>
  );
}

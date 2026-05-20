import { useEffect, useRef, useState } from 'react';
import { 
  Shield, 
  Sparkles, 
  Sword, 
  Flame, 
  Zap, 
  Snowflake, 
  ArrowUpRight, 
  Skull, 
  Terminal 
} from 'lucide-react';
import { type Level } from '../../data/levels';
import HeroSprite from '../sprites/HeroSprite';
import MonsterSprite from '../sprites/MonsterSprite';
import { soundFX } from '../../utils/audio';

interface BattleArenaProps {
  level: Level;
  userCode: string;
  onSuccess: () => void;
  isAttacking: boolean;
  isMonsterDamaged: boolean;
  damagePopup: { show: boolean; text: string } | null;
}

interface Spark {
  id: number;
  x: number;
  y: number;
  color: string;
  style: React.CSSProperties;
}

interface Ability {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  effectClass: string;
}

const HERO_ABILITIES: Record<'knight' | 'mage' | 'rogue', Ability[]> = {
  knight: [
    { id: 'k1', name: 'Lâmina Flexbox', description: 'Corte horizontal veloz ideal para alinhar eixos.', icon: 'Sword', color: 'text-cyan-400 border-cyan-500/30 bg-cyan-950/20 shadow-[0_0_10px_rgba(34,211,238,0.15)] hover:border-cyan-500/60', effectClass: 'slash' },
    { id: 'k2', name: 'Escudo Centralizador', description: 'Barreira divina que alinha a segurança da equipe.', icon: 'Shield', color: 'text-amber-400 border-amber-500/30 bg-amber-950/20 shadow-[0_0_10px_rgba(251,191,36,0.15)] hover:border-amber-500/60', effectClass: 'shield' },
    { id: 'k3', name: 'Golpe Esmagador', description: 'Ataque pesado gerando tremores destrutivos.', icon: 'Sparkles', color: 'text-rose-400 border-rose-500/30 bg-rose-950/20 shadow-[0_0_10px_rgba(244,63,94,0.15)] hover:border-rose-500/60', effectClass: 'heavy-slash' }
  ],
  mage: [
    { id: 'm1', name: 'Bola de Fogo Grid', description: 'Lança esferas de fogo ardente em áreas ordenadas.', icon: 'Flame', color: 'text-orange-400 border-orange-500/30 bg-orange-950/20 shadow-[0_0_10px_rgba(249,115,22,0.15)] hover:border-orange-500/60', effectClass: 'fireball' },
    { id: 'm2', name: 'Relâmpago Alinhado', description: 'Um raio místico de alta voltagem atinge o alvo.', icon: 'Zap', color: 'text-purple-400 border-purple-500/30 bg-purple-950/20 shadow-[0_0_10px_rgba(168,85,247,0.15)] hover:border-purple-500/60', effectClass: 'lightning' },
    { id: 'm3', name: 'Nevasca Absoluta', description: 'Congela inimigos sob uma chuva de cristais frios.', icon: 'Snowflake', color: 'text-blue-400 border-blue-500/30 bg-blue-950/20 shadow-[0_0_10px_rgba(59,130,246,0.15)] hover:border-blue-500/60', effectClass: 'ice-tempest' }
  ],
  rogue: [
    { id: 'r1', name: 'Ataque Furtivo', description: 'Golpe rápido das sombras com precisão cirúrgica.', icon: 'Sword', color: 'text-emerald-400 border-emerald-500/30 bg-emerald-950/20 shadow-[0_0_10px_rgba(16,185,129,0.15)] hover:border-emerald-500/60', effectClass: 'shadow-strike' },
    { id: 'r2', name: 'Flecha Sombria', description: 'Disparo veloz de vento que rasga a retaguarda.', icon: 'ArrowUpRight', color: 'text-lime-400 border-lime-500/30 bg-lime-950/20 shadow-[0_0_10px_rgba(132,204,22,0.15)] hover:border-lime-500/60', effectClass: 'arrow' },
    { id: 'r3', name: 'Bomba de Ácido', description: 'Gases corrosivos cobrem o campo de batalha.', icon: 'Skull', color: 'text-teal-400 border-teal-500/30 bg-teal-950/20 shadow-[0_0_10px_rgba(20,184,166,0.15)] hover:border-teal-500/60', effectClass: 'acid-fog' }
  ]
};

const renderAbilityIcon = (iconName: string, className: string) => {
  switch (iconName) {
    case 'Sword': return <Sword className={className} />;
    case 'Shield': return <Shield className={className} />;
    case 'Sparkles': return <Sparkles className={className} />;
    case 'Flame': return <Flame className={className} />;
    case 'Zap': return <Zap className={className} />;
    case 'Snowflake': return <Snowflake className={className} />;
    case 'Dagger': return <Sword className={className} />;
    case 'ArrowUpRight': return <ArrowUpRight className={className} />;
    case 'Skull': return <Skull className={className} />;
    default: return <Sword className={className} />;
  }
};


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
  
  // Estados para Sensor de Proximidade e Partículas
  const [minDistanceVal, setMinDistanceVal] = useState<number>(999);
  const [proximityStatus, setProximityStatus] = useState<'far' | 'near' | 'aligned'>('far');
  const [sparks, setSparks] = useState<Spark[]>([]);

  // Estados locais para Habilidades e Log de Combate
  const heroConfig = level.heroes[0];
  const heroType = heroConfig?.type || 'knight';
  const abilities = HERO_ABILITIES[heroType] || HERO_ABILITIES.knight;

  const [selectedAbilityId, setSelectedAbilityId] = useState<string>('');
  const [logs, setLogs] = useState<string[]>([]);

  const logContainerRef = useRef<HTMLDivElement>(null);
  const lastProximityRef = useRef<'far' | 'near' | 'aligned'>('far');
  const lastIsAttacking = useRef(false);
  const lastIsMonsterDamaged = useRef(false);

  // Redefinir habilidade padrão quando muda de fase
  useEffect(() => {
    const defaultAbility = HERO_ABILITIES[heroType]?.[0]?.id || 'k1';
    setSelectedAbilityId(defaultAbility);
  }, [level, heroType]);

  const selectedAbility = abilities.find((a) => a.id === selectedAbilityId) || abilities[0];

  // Efeito 1: Inicialização do Log por nível
  useEffect(() => {
    setLogs([
      `⚔️ Explorando Masmorra de ${level.category}: "${level.title}"...`,
      `👾 Os monstros ${level.targets.map(t => t.name).join(', ')} apareceram!`,
      `💡 Grimório sugere: Use ${level.properties.join(', ')} para alinhá-los!`
    ]);
  }, [level]);

  // Efeito 2: Rolar automaticamente a janela de Logs
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);

  // Efeito 3: Registrar mudanças na proximidade
  useEffect(() => {
    if (proximityStatus !== lastProximityRef.current) {
      if (proximityStatus === 'aligned') {
        setLogs((prev) => [
          ...prev.slice(-10),
          `✨ ALINHAMENTO COMPLETO! A runa atingiu 100% de energia. Feitiço pronto para conjuração!`
        ]);
      } else if (proximityStatus === 'near') {
        setLogs((prev) => [
          ...prev.slice(-10),
          `📡 Sinal Rúnico detectado! A distância física foi reduzida.`
        ]);
      } else if (proximityStatus === 'far' && lastProximityRef.current !== 'far') {
        setLogs((prev) => [
          ...prev.slice(-10),
          `⚠️ Sinal perdido. Ajuste as propriedades para alinhar os heróis.`
        ]);
      }
      lastProximityRef.current = proximityStatus;
    }
  }, [proximityStatus]);

  // Efeito 4: Registrar o ataque místico
  useEffect(() => {
    if (isAttacking && !lastIsAttacking.current) {
      const heroName = level.heroes[0]?.name || 'Herói';
      setLogs((prev) => [
        ...prev.slice(-10),
        `⚔️ ${heroName} conjura técnica mística '${selectedAbility.name}'!`
      ]);
    }
    lastIsAttacking.current = isAttacking;
  }, [isAttacking, level, selectedAbility]);

  // Efeito 5: Registrar o dano e a vitória
  useEffect(() => {
    if (isMonsterDamaged && !lastIsMonsterDamaged.current) {
      const monsterNames = level.targets.map(t => t.name).join(', ');
      const isBoss = level.targets.some((t) => t.type === 'boss');
      const dmg = isBoss ? '999 (CRITICAL!)' : '150';
      setLogs((prev) => [
        ...prev.slice(-10),
        `💥 IMPACTO! ${monsterNames} sofreu -${dmg} de dano elemental de CSS!`,
        `🏆 Vitória brilhante! Masmorra concluída.`
      ]);
    }
    lastIsMonsterDamaged.current = isMonsterDamaged;
  }, [isMonsterDamaged, level]);

  // Compilar e escopar o CSS do usuário e estilos iniciais de forma segura
  useEffect(() => {
    try {
      let css = '';
      
      // Injetar estilos iniciais da arena (arenaStyle) como regras CSS de baixa especificidade
      if (level.arenaStyle) {
        const arenaStylesString = Object.entries(level.arenaStyle)
          .map(([k, v]) => {
            const kebabKey = k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
            return `${kebabKey}: ${v};`;
          })
          .join(' ');
        css += `#arena-batalha-sandbox { ${arenaStylesString} }\n`;
      }

      // Injetar estilos iniciais dos heróis como regras CSS normais de menor especificidade
      level.heroes.forEach((hero) => {
        if (hero.style) {
          const heroId = hero.type === 'knight'
            ? 'herói-cavaleiro'
            : hero.type === 'mage'
            ? 'herói-maga'
            : 'herói-ladra';
          css += `#arena-batalha-sandbox #${heroId} { ${hero.style} }\n`;
        }
      });

      const cleanCode = userCode.trim();

      if (cleanCode.includes('{')) {
        // Usuário está declarando seletores cheios (Ex: Níveis 26 e 27)
        // Escopa as classes .plataforma, .hero-element e ids #herói- para rodar apenas na arena sandbox
        css += cleanCode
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

        css += `${mappedSelector} { ${cleanCode} }`;
      }

      setCompiledCSS(css);
    } catch (e) {
      console.warn("Erro ao compilar CSS:", e);
    }
  }, [userCode, level]);

  // Gerar faíscas reais quando o monstro receber dano
  useEffect(() => {
    if (isMonsterDamaged) {
      const colors = ['#f59e0b', '#ef4444', '#f87171', '#fbbf24', '#ffffff', '#c084fc'];
      const newSparks: Spark[] = Array.from({ length: 20 }).map((_, i) => {
        const angle = (i * 2 * Math.PI) / 20 + (Math.random() - 0.5) * 0.25;
        const speed = 35 + Math.random() * 55; // Distância que a faísca percorrerá
        const tx = Math.cos(angle) * speed;
        const ty = Math.sin(angle) * speed;
        const color = colors[Math.floor(Math.random() * colors.length)];

        return {
          id: Math.random() + i,
          x: tx,
          y: ty,
          color,
          style: {
            '--x': `${tx}px`,
            '--y': `${ty}px`,
            backgroundColor: color,
            boxShadow: `0 0 10px ${color}, 0 0 4px #fff`,
            left: '50%',
            top: '40%',
            transform: 'translate(-50%, -50%)',
            animationDelay: `${Math.random() * 0.08}s`
          } as React.CSSProperties
        };
      });
      setSparks(newSparks);
      const timer = setTimeout(() => setSparks([]), 700);
      return () => clearTimeout(timer);
    }
  }, [isMonsterDamaged]);

  // Verificar colisão física real e atualizar sensor de proximidade
  useEffect(() => {
    const checkVictoryAndProximity = () => {
      if (!sandboxRef.current || !targetsRef.current) return;

      const targetElements = targetsRef.current.children;
      const heroElements = sandboxRef.current.querySelectorAll('.hero-element');

      if (targetElements.length === 0 || heroElements.length === 0) return;

      // Tratamento especial para o nível 26 (:nth-child)
      if (level.id === 26) {
        const selectedEven = sandboxRef.current.querySelectorAll('.plataforma:nth-child(even)');
        if (selectedEven.length === 2) {
          const hasStyle = Array.from(selectedEven).some((el) => {
            const bg = window.getComputedStyle(el).backgroundColor;
            return bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent';
          });
          if (hasStyle) {
            setProximityStatus('aligned');
            setMinDistanceVal(0);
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
            setProximityStatus('aligned');
            setMinDistanceVal(0);
            onSuccess();
            return;
          }
        }
      }

      // Validador padrão por colisor híbrido
      let allTargetsMet = true;
      let overallMinDistance = 999;
      let overallMinPct = 100;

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

          // 1. Distância Euclidiana em Pixels
          const dxPx = tCenterX - hCenterX;
          const dyPx = tCenterY - hCenterY;
          const distancePx = Math.sqrt(dxPx * dxPx + dyPx * dyPx);

          // 2. Distância Euclidiana em Percentagem do Sandbox
          const sandboxRect = sandboxRef.current!.getBoundingClientRect();
          const dxPct = ((tCenterX - hCenterX) / sandboxRect.width) * 100;
          const dyPct = ((tCenterY - hCenterY) / sandboxRect.height) * 100;
          const distancePct = Math.sqrt(dxPct * dxPct + dyPct * dyPct);

          if (distancePx < overallMinDistance) {
            overallMinDistance = distancePx;
          }
          if (distancePct < overallMinPct) {
            overallMinPct = distancePct;
          }

          // Tolerância física robusta: 42px ou 9% de desvio relativo do contêiner
          if (distancePx <= 42 || distancePct <= 9) {
            targetOverlapped = true;
          }
        });

        if (!targetOverlapped) {
          allTargetsMet = false;
        }
      }

      setMinDistanceVal(overallMinDistance);

      if (allTargetsMet) {
        setProximityStatus('aligned');
        onSuccess();
      } else if (overallMinDistance <= 125 || overallMinPct <= 26) {
        setProximityStatus('near');
      } else {
        setProximityStatus('far');
      }
    };

    // Atraso de 300ms para aguardar a transição física do CSS das propriedades
    const timeout = setTimeout(checkVictoryAndProximity, 300);
    return () => clearTimeout(timeout);
  }, [compiledCSS, level, onSuccess]);

  // Escolher classe de fundo com base na categoria
  const getArenaBgClass = () => {
    switch (level.category.toLowerCase()) {
      case 'flexbox': return 'arena-bg-forest';
      case 'css grid': return 'arena-bg-castle';
      case 'positioning': return 'arena-bg-tower';
      case 'alquimia visual':
      default:
        return 'arena-bg-void';
    }
  };

  // Renderizar decorações dinâmicas de cenário por categoria de fase
  const renderDecorations = () => {
    switch (level.category.toLowerCase()) {
      case 'flexbox':
        return (
          <div className="absolute inset-0 pointer-events-none z-0">
            {/* Vaga-lumes mágicos flutuantes */}
            <div className="firefly" style={{ top: '30%', left: '15%', '--x': '20px', '--y': '-35px' } as any} />
            <div className="firefly" style={{ top: '65%', left: '25%', '--x': '-25px', '--y': '-20px', animationDelay: '1s' } as any} />
            <div className="firefly" style={{ top: '45%', left: '72%', '--x': '30px', '--y': '-45px', animationDelay: '2s' } as any} />
            <div className="firefly" style={{ top: '20%', left: '80%', '--x': '-18px', '--y': '-30px', animationDelay: '1.5s' } as any} />
            <div className="firefly" style={{ top: '75%', left: '58%', '--x': '15px', '--y': '-20px', animationDelay: '3s' } as any} />
            {/* Névoa de floresta e chão gramado */}
            <div className="absolute bottom-0 left-0 right-0 h-5 bg-gradient-to-t from-emerald-950/70 via-emerald-950/20 to-transparent border-t border-emerald-800/10" />
          </div>
        );
      case 'css grid':
        return (
          <div className="absolute inset-0 pointer-events-none z-0">
            {/* Tochas de masmorras acesas */}
            <div className="absolute top-10 left-6 flex flex-col items-center">
              <div className="w-4.5 h-4.5 bg-gradient-to-t from-red-600 via-orange-500 to-yellow-200 rounded-full blur-[1px] torch-glow" />
              <div className="w-1.5 h-7 bg-slate-800 rounded-t-sm shadow-[0_2px_4px_rgba(0,0,0,0.6)] border-l border-slate-600" />
            </div>
            <div className="absolute top-10 right-6 flex flex-col items-center">
              <div className="w-4.5 h-4.5 bg-gradient-to-t from-red-600 via-orange-500 to-yellow-200 rounded-full blur-[1px] torch-glow" style={{ animationDelay: '0.12s' }} />
              <div className="w-1.5 h-7 bg-slate-800 rounded-t-sm shadow-[0_2px_4px_rgba(0,0,0,0.6)] border-l border-slate-600" />
            </div>
            {/* Solo de pedra e pilares de sombra */}
            <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-slate-900 to-transparent border-t border-slate-800/30" />
          </div>
        );
      case 'positioning':
        return (
          <div className="absolute inset-0 pointer-events-none z-0">
            {/* Nuvens correndo nas alturas */}
            <div className="cloud-layer" />
            <div className="cloud-layer-fast" />
            {/* Efeito de flash de relâmpago místico */}
            <div className="lightning-flash" />
            {/* Abismo escuro */}
            <div className="absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-black to-transparent" />
          </div>
        );
      case 'alquimia visual':
      default:
        return (
          <div className="absolute inset-0 pointer-events-none z-0">
            {/* Estrelas arcanas cintilando */}
            <div className="void-star" style={{ top: '15%', left: '12%', animationDuration: '2.5s' }} />
            <div className="void-star" style={{ top: '22%', left: '78%', animationDelay: '0.6s', animationDuration: '3.2s' }} />
            <div className="void-star" style={{ top: '68%', left: '22%', animationDelay: '1.2s', animationDuration: '2.8s' }} />
            <div className="void-star" style={{ top: '78%', left: '88%', animationDelay: '1.8s', animationDuration: '3.5s' }} />
            <div className="void-star" style={{ top: '42%', left: '92%', animationDelay: '0.4s', animationDuration: '2.2s' }} />
            <div className="void-star" style={{ top: '58%', left: '6%', animationDelay: '1.4s', animationDuration: '2.9s' }} />
            
            {/* Portal estelar translúcido de fundo */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 rounded-full border border-purple-500/10 bg-purple-950/5 animate-spin-slow flex items-center justify-center filter blur-[1px]">
              <div className="w-36 h-36 rounded-full border-2 border-dashed border-pink-500/10 animate-pulse" />
            </div>
            
            {/* Névoa estelar na base */}
            <div className="absolute bottom-0 left-0 right-0 h-5 bg-gradient-to-t from-purple-950/30 to-transparent" />
          </div>
        );
    }
  };

  // Cores dinâmicas para o círculo rúnico
  const getRuneStyles = () => {
    if (proximityStatus === 'aligned') {
      return {
        outer: 'border-emerald-500/80 animate-rune-aligned shadow-[0_0_20px_rgba(16,185,129,0.5)]',
        inner: 'border-emerald-400/50 bg-emerald-950/70 shadow-[0_0_15px_rgba(16,185,129,0.4)]',
        iconColor: 'text-emerald-400 drop-shadow-[0_0_6px_#10b981]'
      };
    }
    if (proximityStatus === 'near') {
      return {
        outer: 'border-yellow-500/80 animate-rune-near shadow-[0_0_15px_rgba(234,179,8,0.4)]',
        inner: 'border-yellow-400/50 bg-yellow-950/60 shadow-[0_0_10px_rgba(234,179,8,0.3)]',
        iconColor: 'text-yellow-400 drop-shadow-[0_0_6px_#eab308]'
      };
    }
    return {
      outer: 'border-red-500/50 animate-spin-slow shadow-[0_0_12px_rgba(239,68,68,0.2)]',
      inner: 'border-red-600/40 bg-gradient-to-br from-red-950/60 to-slate-900 border-red-500/40 shadow-[0_0_8px_rgba(239,68,68,0.3)]',
      iconColor: 'text-red-400 drop-shadow-[0_0_4px_#ef4444]'
    };
  };

  const runeStyle = getRuneStyles();

  return (
    <div className="w-full flex flex-col gap-3">
      
      {/* Folha de estilos inline dinâmica e escopada na arena */}
      <style>{compiledCSS}</style>

      {/* Título da Masmorra & Sensor de Proximidade */}
      <div className="flex items-center justify-between px-2 select-none">
        <span 
          className="text-amber-500/80 text-[10px] font-bold tracking-widest uppercase flex items-center gap-1"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <Shield className="w-3.5 h-3.5" /> REINO: {level.category}
        </span>
        
        {/* HUD Rúnico Premium de Proximidade (Feedback Dinâmico) */}
        <div className="text-[10px] font-bold font-mono tracking-wide">
          {proximityStatus === 'aligned' ? (
            <span className="text-emerald-400 flex items-center gap-1 animate-pulse">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> SINAL RÚNICO: ALINHAMENTO PERFEITO! (100%)
            </span>
          ) : proximityStatus === 'near' ? (
            <span className="text-yellow-400 flex items-center gap-1 animate-pulse">
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" /> SINAL RÚNICO: DETECTADO ({Math.max(15, Math.min(95, Math.round(100 - (minDistanceVal - 42) * 0.6)))}%)
            </span>
          ) : (
            <span className="text-slate-500 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-600 animate-ping" /> SINAL RÚNICO: BUSCANDO SINAL...
            </span>
          )}
        </div>
      </div>

      {/* Palco Físico da Arena de Combate com cenário temático e tremor de terra */}
      <div className={`w-full h-80 relative rounded-2xl border-2 border-slate-800 bg-slate-950 overflow-hidden shadow-2xl transition-all duration-300 ${getArenaBgClass()} ${
        isMonsterDamaged ? 'arena-damaged-heavy' : ''
      }`}>
        
        {/* Camadas Decorativas do Cenário */}
        {renderDecorations()}
        
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none z-0" />

        {/* Efeito de Flash na Tela (Combate Físico/Mágico) */}
        {isAttacking && (
          <div className={`screen-flash absolute inset-0 z-50 pointer-events-none ${
            level.id % 2 === 0 ? 'bg-cyan-400/20' : 'bg-purple-500/25'
          }`} />
        )}
        {isMonsterDamaged && (
          <div className="screen-flash bg-red-600/18 absolute inset-0 z-50 pointer-events-none" />
        )}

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
                <div className={`absolute w-16 h-16 rounded-full border-2 border-dashed transition-all duration-300 ${runeStyle.outer}`} />
                <div className={`absolute w-12 h-12 rounded-full border border-double transition-all duration-300 flex items-center justify-center ${runeStyle.inner}`}>
                  <Sparkles className={`w-4.5 h-4.5 transition-all duration-300 ${runeStyle.iconColor}`} />
                </div>

                {/* Explosão de Partículas (Faíscas de Impacto de Dano) */}
                {isMonsterDamaged && sparks.map((spark) => (
                  <div
                    key={spark.id}
                    className="spark-particle"
                    style={spark.style}
                  />
                ))}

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
            {/* Lâmina Flexbox (Corte de Espada Ciano) */}
            {selectedAbility.effectClass === 'slash' && (
              <div className="sword-slash w-42 h-8 bg-gradient-to-r from-transparent via-cyan-300 to-transparent rotate-[25deg] relative flex items-center justify-center shadow-[0_0_15px_rgba(34,211,238,0.6)]">
                <Sword className="w-7 h-7 text-cyan-100 -rotate-[25deg] animate-pulse" />
              </div>
            )}
            
            {/* Escudo Centralizador (Proteção Dourada) */}
            {selectedAbility.effectClass === 'shield' && (
              <div className="shield-glow-effect absolute w-36 h-36 border-4 border-amber-400 rounded-full flex items-center justify-center shadow-[0_0_30px_#f59e0b]">
                <Shield className="w-12 h-12 text-amber-100" />
              </div>
            )}
            
            {/* Golpe Esmagador (Físico Pesado Crítico) */}
            {selectedAbility.effectClass === 'heavy-slash' && (
              <div className="heavy-slash-effect absolute w-48 h-12 bg-gradient-to-r from-transparent via-rose-500 to-transparent rotate-[-15deg] flex items-center justify-center shadow-[0_0_25px_#f43f5e]">
                <Sparkles className="w-10 h-10 text-rose-100" />
              </div>
            )}

            {/* Bola de Fogo Grid (Explosão Flamejante) */}
            {selectedAbility.effectClass === 'fireball' && (
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-full animate-ping flex items-center justify-center relative shadow-[0_0_25px_#f97316]">
                <div className="w-8 h-8 bg-yellow-400 rounded-full animate-pulse shadow-[0_0_15px_#facc15]" />
              </div>
            )}

            {/* Relâmpago Alinhado (Relâmpago Violeta de Cima para Baixo) */}
            {selectedAbility.effectClass === 'lightning' && (
              <div className="lightning-fall-effect absolute inset-x-0 top-0 bottom-6 bg-gradient-to-b from-transparent via-purple-500/80 to-transparent w-2.5 mx-auto flex items-end justify-center shadow-[0_0_30px_#a855f7]">
                <Zap className="w-10 h-10 text-purple-100 animate-bounce -mb-5" />
              </div>
            )}

            {/* Nevasca Absoluta (Tempestade de Gelo Azul) */}
            {selectedAbility.effectClass === 'ice-tempest' && (
              <div className="ice-freeze-effect absolute w-44 h-44 border-2 border-dashed border-blue-400 rounded-full flex items-center justify-center shadow-[0_0_25px_#3b82f6] animate-spin-slow">
                <Snowflake className="w-12 h-12 text-blue-200" />
              </div>
            )}

            {/* Ataque Furtivo (Cortes Rápidos de Adaga das Sombras) */}
            {selectedAbility.effectClass === 'shadow-strike' && (
              <div className="shadow-cut-effect absolute w-36 h-36 bg-emerald-950/40 rounded-full border border-emerald-500/30 flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.4)]">
                <Sword className="w-10 h-10 text-emerald-400 drop-shadow-[0_0_6px_#10b981]" />
              </div>
            )}

            {/* Flecha Sombria (Disparo Verde-Limão Veloz) */}
            {selectedAbility.effectClass === 'arrow' && (
              <div className="arrow-fly-effect absolute w-32 h-2 bg-gradient-to-r from-transparent via-lime-400 to-transparent rotate-[45deg] shadow-[0_0_15px_#84cc16]">
                <ArrowUpRight className="w-6 h-6 text-lime-100 -mt-2 -rotate-[45deg]" />
              </div>
            )}

            {/* Bomba de Ácido (Fumaça Azul-Piscina Corrosiva) */}
            {selectedAbility.effectClass === 'acid-fog' && (
              <div className="acid-smoke-effect absolute w-48 h-28 bg-teal-900/30 rounded-3xl border border-teal-500/20 shadow-[0_0_30px_rgba(20,184,166,0.3)] flex items-center justify-center">
                <Skull className="w-10 h-10 text-teal-300 drop-shadow-[0_0_8px_#14b8a6]" />
              </div>
            )}
          </div>
        )}

        {/* Popup de Dano Clássico RPG de 16-Bits */}
        {damagePopup && damagePopup.show && (
          <div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 damage-popup font-bold text-red-500 text-lg md:text-xl drop-shadow-[0_3px_5px_rgba(0,0,0,0.95)] tracking-wider animate-bounce"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {damagePopup.text}
          </div>
        )}

      </div>

      {/* ==================== ARSENAL DE COMBATE E LOG RETRÔ ==================== */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 w-full mt-1">
        
        {/* Painel do Arsenal de Combate */}
        <div className="md:col-span-6 bg-slate-900/40 border border-slate-800/80 rounded-2xl p-3 flex flex-col gap-2 relative overflow-hidden backdrop-blur-md">
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-500/5 to-transparent rounded-full blur-xl pointer-events-none" />
          
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-2 mb-1">
            <span 
              className="text-slate-300 text-[10px] font-bold tracking-widest uppercase flex items-center gap-1.5 font-sans"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              ⚔️ ARSENAL DE {heroConfig?.name.toUpperCase() || 'HERÓI'}
            </span>
            <span className="text-[8px] px-2 py-0.5 bg-slate-850 border border-slate-700/60 rounded text-slate-400 font-mono tracking-wide uppercase select-none">
              CLASSE: {heroType === 'knight' ? 'Cavaleiro' : heroType === 'mage' ? 'Maga' : 'Ladra'}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {abilities.map((ability) => {
              const isSelected = ability.id === selectedAbilityId;
              return (
                <button
                  key={ability.id}
                  type="button"
                  onClick={() => {
                    setSelectedAbilityId(ability.id);
                    soundFX.playClick();
                  }}
                  className={`flex flex-col items-center justify-center p-2 rounded-xl border text-center transition-all duration-300 group gap-1 cursor-pointer min-h-[68px] relative overflow-hidden ${
                    isSelected 
                      ? `${ability.color.split(' ').slice(1).join(' ')} ring-1 ring-offset-1 ring-offset-slate-950 ring-blue-500/30 scale-[1.02] border-current`
                      : 'border-slate-800/80 hover:border-slate-700 hover:bg-slate-800/20 text-slate-500 hover:text-slate-400'
                  }`}
                >
                  <div className={`p-1.5 rounded-lg transition-transform duration-300 group-hover:scale-110 ${
                    isSelected ? 'bg-slate-950/40 text-current' : 'bg-slate-950/20 text-slate-500'
                  }`}>
                    {renderAbilityIcon(ability.icon, 'w-4 h-4')}
                  </div>
                  <span className={`text-[9px] font-bold tracking-wide transition-colors ${
                    isSelected ? 'text-slate-200' : 'text-slate-400'
                  }`}>
                    {ability.name}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="text-[9px] text-slate-500 leading-relaxed font-mono px-1.5 py-1 bg-slate-950/30 rounded-lg border border-slate-950/10 min-h-[30px] flex items-center justify-center text-center">
            {selectedAbility.description}
          </div>
        </div>

        {/* Log de Batalha Retrô */}
        <div className="md:col-span-6 bg-slate-950 border border-slate-800 rounded-2xl p-3 flex flex-col gap-2 relative overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-900 pb-2 select-none">
            <span 
              className="text-slate-400 text-[10px] font-bold tracking-widest uppercase flex items-center gap-1.5 font-mono"
            >
              <Terminal className="w-3.5 h-3.5 text-amber-500 animate-pulse" /> LOG DE BATALHA RETRÔ
            </span>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-slate-500 text-[8px] font-mono uppercase tracking-wider">ONLINE</span>
            </div>
          </div>
          
          <div 
            ref={logContainerRef}
            className="h-28 overflow-y-auto font-mono text-[9px] leading-relaxed space-y-1.5 pr-1 text-left select-text scroll-smooth custom-scrollbar"
            style={{ scrollbarWidth: 'thin', scrollbarColor: '#334155 #020617' }}
          >
            {logs.map((log, index) => {
              let textClass = 'text-slate-400';
              if (log.includes('💥') || log.includes('⚠️')) {
                textClass = 'text-rose-400 font-medium';
              } else if (log.includes('✨') || log.includes('🏆') || log.includes('ALINHAMENTO COMPLETO')) {
                textClass = 'text-emerald-400 font-bold';
              } else if (log.includes('⚔️') || log.includes('🛡️')) {
                textClass = 'text-amber-400 font-medium';
              } else if (log.includes('📡') || log.includes('💡')) {
                textClass = 'text-cyan-400';
              }
              
              return (
                <div key={index} className={`flex items-start gap-1 ${textClass} animate-fade-in`}>
                  <span className="text-slate-600 shrink-0 select-none">
                    [{new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}]
                  </span>
                  <span>{log}</span>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}

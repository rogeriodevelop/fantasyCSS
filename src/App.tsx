import { useState, useEffect } from 'react';
import { Volume2, VolumeX, BookOpen, Map, RotateCcw, Trophy, ShieldAlert, Sword } from 'lucide-react';
import { levels } from './data/levels';
import { soundFX } from './utils/audio';
import DialogueBox from './components/ui/DialogueBox';
import CodeEditor from './components/ui/CodeEditor';
import Cheatsheet from './components/ui/Cheatsheet';
import LevelSelector from './components/ui/LevelSelector';
import ConfirmModal from './components/ui/ConfirmModal';
import BattleArena from './components/battle/BattleArena';

export default function App() {
  // ==================== ESTADOS DE PROGRESsO (PERSISTENTES) ====================
  const [currentLevelId, setCurrentLevelId] = useState<number>(() => {
    const saved = localStorage.getItem('css_quest_current_level');
    return saved ? parseInt(saved, 10) : 1;
  });

  const [unlockedLevelId, setUnlockedLevelId] = useState<number>(() => {
    const saved = localStorage.getItem('css_quest_unlocked_level');
    return saved ? parseInt(saved, 10) : 1;
  });

  const [completedLevels, setCompletedLevels] = useState<number[]>(() => {
    const saved = localStorage.getItem('css_quest_completed_levels');
    return saved ? JSON.parse(saved) : [];
  });

  const [xp, setXp] = useState<number>(() => {
    const saved = localStorage.getItem('css_quest_xp');
    return saved ? parseInt(saved, 10) : 0;
  });

  const [isMuted, setIsMuted] = useState<boolean>(() => {
    const saved = localStorage.getItem('css_quest_muted');
    return saved === 'true';
  });

  // ==================== ESTADOS DE INTERFACE (UI) ====================
  const [userCode, setUserCode] = useState<string>('');
  const [isLevelSelectorOpen, setIsLevelSelectorOpen] = useState(false);
  const [isCheatsheetOpen, setIsCheatsheetOpen] = useState(false);
  const [showVictoryModal, setShowVictoryModal] = useState(false);
  const [validationSuccess, setValidationSuccess] = useState(false);

  // ==================== ESTADOS DO MOTOR DE COMBATE (ANIMAÇÕES) ====================
  const [isAttacking, setIsAttacking] = useState(false);
  const [isMonsterDamaged, setIsMonsterDamaged] = useState(false);
  const [damagePopup, setDamagePopup] = useState<{ show: boolean; text: string } | null>(null);

  const activeLevel = levels.find((l) => l.id === currentLevelId) || levels[0];

  // Sincronizar o estado de Mute com o sintetizador SoundFX
  useEffect(() => {
    soundFX.setMute(isMuted);
    localStorage.setItem('css_quest_muted', isMuted ? 'true' : 'false');
  }, [isMuted]);

  // Persistir progresso no localStorage
  useEffect(() => {
    localStorage.setItem('css_quest_current_level', currentLevelId.toString());
  }, [currentLevelId]);

  useEffect(() => {
    localStorage.setItem('css_quest_unlocked_level', unlockedLevelId.toString());
  }, [unlockedLevelId]);

  useEffect(() => {
    localStorage.setItem('css_quest_completed_levels', JSON.stringify(completedLevels));
  }, [completedLevels]);

  useEffect(() => {
    localStorage.setItem('css_quest_xp', xp.toString());
  }, [xp]);

  // Redefinir validações e códigos ao mudar de fase
  useEffect(() => {
    setValidationSuccess(false);
    setShowVictoryModal(false);
    setIsAttacking(false);
    setIsMonsterDamaged(false);
    setDamagePopup(null);
  }, [currentLevelId]);

  const handleMuteToggle = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    soundFX.playClick();
  };

  // Quando o motor da arena detecta posicionamento/solução correta
  const handleLevelSuccess = () => {
    if (validationSuccess) return;
    setValidationSuccess(true);
  };

  // Desencadeia a coreografia de ataque e dano físico do RPG de 16-bits
  const triggerBattleShowdown = () => {
    if (!validationSuccess) {
      soundFX.playError();
      setDamagePopup({ show: true, text: 'ALINHAMENTO INCORRETO!' });
      setTimeout(() => setDamagePopup(null), 1000);
      return;
    }

    // Sequência de animação
    setIsAttacking(true);
    if (activeLevel.id % 2 === 0) {
      soundFX.playSlash();
    } else {
      soundFX.playSpell();
    }

    // 400ms: Dano no Monstro e Popup
    setTimeout(() => {
      setIsMonsterDamaged(true);
      const isBoss = activeLevel.targets.some((t) => t.type === 'boss');
      const dmgText = isBoss ? 'CRITICAL: -999 HP!' : '-150 HP!';
      setDamagePopup({ show: true, text: dmgText });
    }, 300);

    // 1200ms: Mostra a tela de Vitória
    setTimeout(() => {
      setIsAttacking(false);
      setIsMonsterDamaged(false);
      setDamagePopup(null);
      setShowVictoryModal(true);

      // Atualiza conquistas se for a primeira conclusão desta fase
      if (!completedLevels.includes(currentLevelId)) {
        setCompletedLevels((prev) => [...prev, currentLevelId]);
        setXp((prev) => prev + 100);
        // Desbloquear a próxima fase mística
        if (currentLevelId === unlockedLevelId && unlockedLevelId < 30) {
          setUnlockedLevelId((prev) => prev + 1);
        }
      }
    }, 1300);
  };

  // Avançar para a próxima fase
  const handleNextLevel = () => {
    setShowVictoryModal(false);
    if (currentLevelId < 30) {
      setCurrentLevelId((prev) => prev + 1);
    } else {
      // Zerou o jogo!
      setIsLevelSelectorOpen(true);
    }
  };

  // Reiniciar toda a jornada (resetar localStorage)
  const handleResetJourney = () => {
    soundFX.playClick();
    if (window.confirm("Você tem certeza de que deseja apagar todas as suas runas conquistadas e reiniciar sua aventura do nível 1?")) {
      setCurrentLevelId(1);
      setUnlockedLevelId(1);
      setCompletedLevels([]);
      setXp(0);
      localStorage.clear();
      soundFX.playSpell();
    }
  };

  const completionPercent = Math.round((completedLevels.length / 30) * 100);

  return (
    <div className="min-h-screen w-full flex flex-col bg-slate-950 text-slate-100 overflow-x-hidden relative">
      
      {/* Luz Estelar Superior */}
      <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-indigo-500/5 to-transparent pointer-events-none" />

      {/* ==================== CABAÇALHO DO PAINEL REAL ==================== */}
      <header className="w-full bg-slate-900/80 border-b border-slate-800 backdrop-blur-md sticky top-0 z-40 select-none">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Logo e Slogan */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 border border-amber-300 flex items-center justify-center shadow-lg shadow-amber-500/20">
              <Trophy className="w-5 h-5 text-slate-950 stroke-[2.5]" />
            </div>
            <div>
              <h1 
                className="text-amber-400 text-sm md:text-base font-bold tracking-widest leading-none"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                CSS QUEST
              </h1>
              <span className="text-[9px] text-slate-400 uppercase tracking-widest font-bold block mt-0.5">
                Legend of the Styling Realms
              </span>
            </div>
          </div>

          {/* HUD de Status do Herói (XP, Nível Atual e Progresso) */}
          <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
            <div className="flex items-center gap-3">
              {/* Barra de XP */}
              <div className="flex flex-col text-right">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                  NÍVEL DE REINO: <span className="text-amber-400">{xp} XP</span>
                </span>
                <div className="w-24 sm:w-36 h-2 bg-slate-950 border border-slate-800 rounded-full overflow-hidden mt-1 shadow-inner">
                  <div 
                    className="h-full bg-amber-500 rounded-full transition-all duration-500 shadow-[0_0_8px_#f59e0b]"
                    style={{ width: `${completionPercent}%` }}
                  />
                </div>
              </div>

              {/* Distintivo de Nível */}
              <div className="h-10 px-3 rounded-lg border border-slate-800 bg-slate-950 flex flex-col items-center justify-center font-bold">
                <span className="text-[8px] text-amber-500 uppercase tracking-widest leading-none">CONCLUÍDO</span>
                <span className="text-sm font-mono text-slate-100">{completionPercent}%</span>
              </div>
            </div>

            {/* Ações Rápidas (Áudio, Grimório) */}
            <div className="flex gap-1.5 shrink-0">
              <button
                onClick={handleMuteToggle}
                className="p-2 rounded-lg border border-slate-800 bg-slate-950/80 text-slate-400 hover:text-amber-400 hover:border-amber-600/50 transition-colors"
                title={isMuted ? 'Ativar Efeitos Sonoros' : 'Mudar Áudio'}
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>

              <button
                onClick={() => {
                  soundFX.playClick();
                  setIsCheatsheetOpen(true);
                }}
                className="flex items-center gap-1 px-3 py-2 rounded-lg border border-slate-800 bg-slate-950/80 text-slate-400 hover:text-amber-400 hover:border-amber-600/50 text-[10px] font-bold tracking-widest uppercase transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                <span className="hidden md:inline">GRIMÓRIO</span>
              </button>
            </div>
          </div>

        </div>
      </header>

      {/* ==================== CORPO CENTRAL DO JOGO ==================== */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-6 md:py-8 flex flex-col lg:flex-row gap-6 items-stretch">
        
        {/* COLUNA ESQUERDA: NARRATIVA, CODIFICAÇÃO E AÇÃO */}
        <section className="flex-1 flex flex-col gap-5 min-w-0">
          
          {/* Barra de Seleção Rápida de Fase */}
          <div className="flex items-center justify-between bg-slate-900/40 border border-slate-800/80 rounded-xl p-3 select-none">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-amber-500 rounded-full animate-pulse" />
              <h2 
                className="text-slate-100 text-xs md:text-sm font-bold tracking-wider"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                MISSÃO ATUAL: <span className="text-amber-400">NÍVEL {activeLevel.id}</span>
              </h2>
            </div>
            
            <button
              onClick={() => {
                soundFX.playClick();
                setIsLevelSelectorOpen(true);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-amber-500/50 hover:text-amber-400 text-[10px] font-bold tracking-widest uppercase transition-all"
            >
              <Map className="w-3.5 h-3.5" />
              <span>MAPA DE MISSÕES</span>
            </button>
          </div>

          {/* Diálogos Classicos JRPG com Oradores */}
          <DialogueBox
            story={activeLevel.story}
            speaker={activeLevel.speaker}
            avatar={activeLevel.speakerAvatar}
            tutorial={activeLevel.tutorial}
          />

          {/* Editor de Código de Alta Fidelidade */}
          <CodeEditor
            selector={activeLevel.selector}
            defaultCode={activeLevel.defaultCode}
            onChange={(val) => setUserCode(val)}
            properties={activeLevel.properties}
            hint={activeLevel.hint}
            solution={activeLevel.solution}
          />

          {/* Botão Gigante Conjurar / Batalhar */}
          <button
            onClick={triggerBattleShowdown}
            className={`w-full py-4 px-6 rounded-xl border font-bold text-xs md:text-sm tracking-widest uppercase shadow-xl transition-all select-none active:translate-y-0.5 flex items-center justify-center gap-2.5 ${
              validationSuccess
                ? 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 border-amber-300/30 text-slate-950 shadow-amber-600/10 cursor-pointer animate-pulse-glow hover:scale-[1.01]'
                : 'bg-slate-900 border-slate-800 text-slate-500 cursor-not-allowed hover:bg-slate-900/90'
            }`}
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <Sword className={`w-4 h-4 ${validationSuccess ? 'animate-bounce' : ''}`} />
            <span>
              {validationSuccess ? 'CONJURAR FEITIÇO SUPREMO!' : 'AGUARDANDO ALINHAMENTO FÍSICO...'}
            </span>
          </button>

        </section>

        {/* COLUNA DIREITA: ARENA DE COMBATE GRÁFICA */}
        <aside className="w-full lg:w-[480px] xl:w-[500px] shrink-0 flex flex-col gap-4">
          
          {/* Componente Arena Principal */}
          <BattleArena
            level={activeLevel}
            userCode={userCode}
            onSuccess={handleLevelSuccess}
            isAttacking={isAttacking}
            isMonsterDamaged={isMonsterDamaged}
            damagePopup={damagePopup}
          />

          {/* Informações Extras de Status */}
          <div className="bg-slate-900/30 border border-slate-900/80 rounded-xl p-4 flex flex-col justify-between text-xs gap-3">
            <div className="space-y-1.5">
              <strong 
                className="text-amber-500 text-[10px] font-bold tracking-widest uppercase block"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                DETECTOR TÁTICO DE COMBATE
              </strong>
              <p className="text-slate-400 text-[11px] leading-relaxed">
                Escreva propriedades CSS corretas para mover seus heróis até os círculos vermelhos rúnicos de contenção de monstros. Quando o detector acusar "ALINHAMENTO COMPLETO", seu feitiço estará pronto para a ação!
              </p>
            </div>

            {/* Resetar Jogo */}
            <div className="flex items-center justify-between border-t border-slate-900 pt-3 mt-1">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                MAIOR RECOMPENSA: DOMINAR O GRID & FLEXBOX
              </span>
              <button
                onClick={handleResetJourney}
                className="flex items-center gap-1 text-[10px] text-red-500 hover:text-red-400 transition-colors font-bold uppercase tracking-wider"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>APAGAR PROGRESSO</span>
              </button>
            </div>
          </div>

        </aside>

      </main>

      {/* ==================== COMPONENTES FLUTUANTES / MODAIS ==================== */}

      {/* Seletor de Fases Mapa RPG */}
      {isLevelSelectorOpen && (
        <LevelSelector
          levels={levels}
          currentLevelId={currentLevelId}
          unlockedLevelId={unlockedLevelId}
          completedLevels={completedLevels}
          onSelectLevel={(id) => setCurrentLevelId(id)}
          onClose={() => setIsLevelSelectorOpen(false)}
        />
      )}

      {/* Grimório / Drawer de Dicas CSS */}
      <Cheatsheet
        isOpen={isCheatsheetOpen}
        onClose={() => setIsCheatsheetOpen(false)}
      />

      {/* Tela de Vitória / Avançar Fase */}
      {showVictoryModal && (
        <ConfirmModal
          levelId={activeLevel.id}
          title={activeLevel.title}
          category={activeLevel.category}
          story={activeLevel.story}
          onNext={handleNextLevel}
          isLast={activeLevel.id === 30}
        />
      )}

      {/* ==================== RODAPÉ DO REINO ==================== */}
      <footer className="w-full bg-slate-950 border-t border-slate-900/80 py-4 select-none mt-auto">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-3 text-[10px] font-bold text-slate-600 uppercase tracking-widest">
          <span>© 2026 CSS QUEST: LEGEND OF THE STYLING REALMS</span>
          <div className="flex items-center gap-1.5 text-amber-600/80">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>DESENVOLVIDO PARA O ENSINO SUPREMO DE CSS</span>
          </div>
        </div>
      </footer>

    </div>
  );
}

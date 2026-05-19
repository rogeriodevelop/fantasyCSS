import { useState } from 'react';
import { X, HelpCircle, LayoutGrid, Layers, Award, ShieldAlert } from 'lucide-react';
import { soundFX } from '../../utils/audio';

interface CheatsheetProps {
  isOpen: boolean;
  onClose: () => void;
}

type TabType = 'flexbox' | 'grid' | 'position' | 'effects';

export default function Cheatsheet({ isOpen, onClose }: CheatsheetProps) {
  const [activeTab, setActiveTab] = useState<TabType>('flexbox');

  if (!isOpen) return null;

  const renderContent = () => {
    switch (activeTab) {
      case 'flexbox':
        return (
          <div className="space-y-4 text-slate-300 text-xs md:text-sm animate-fade-in">
            <div className="p-3 bg-blue-950/20 border border-blue-500/20 rounded-lg">
              <h4 className="text-blue-400 font-bold mb-1 flex items-center gap-1.5 text-xs tracking-wider">
                <LayoutGrid className="w-3.5 h-3.5" /> CONTAINER FLEXBOX
              </h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Ative com <code>display: flex;</code> no elemento pai para habilitar o fluxo.
              </p>
            </div>

            <div className="space-y-2.5">
              <div>
                <strong className="text-slate-100 font-bold block mb-1">justify-content:</strong>
                <p className="text-slate-400 text-xs mb-1">Alinhamento horizontal (eixo principal):</p>
                <ul className="list-disc pl-4 space-y-1 text-xs">
                  <li><code>flex-start</code>: Itens no início (esquerda).</li>
                  <li><code>flex-end</code>: Itens no fim (direita).</li>
                  <li><code>center</code>: Centraliza todos os itens.</li>
                  <li><code>space-between</code>: Espaços iguais entre eles, extremidades coladas.</li>
                  <li><code>space-around</code>: Espaço uniforme ao redor de cada item.</li>
                </ul>
              </div>

              <div>
                <strong className="text-slate-100 font-bold block mb-1">align-items:</strong>
                <p className="text-slate-400 text-xs mb-1">Alinhamento vertical (eixo cruzado):</p>
                <ul className="list-disc pl-4 space-y-1 text-xs">
                  <li><code>flex-start</code>: Topo da linha.</li>
                  <li><code>flex-end</code>: Base da linha.</li>
                  <li><code>center</code>: Meio vertical.</li>
                  <li><code>stretch</code>: Estica para preencher a altura total.</li>
                </ul>
              </div>

              <div>
                <strong className="text-slate-100 font-bold block mb-1">flex-direction:</strong>
                <p className="text-slate-400 text-xs mb-1">Direção do fluxo principal:</p>
                <ul className="list-disc pl-4 space-y-1 text-xs">
                  <li><code>row</code>: Alinha em linha (padrão).</li>
                  <li><code>column</code>: Alinha em coluna vertical.</li>
                  <li><code>row-reverse</code>: Linha invertida (direita para esquerda).</li>
                  <li><code>column-reverse</code>: Coluna invertida (baixo para cima).</li>
                </ul>
              </div>

              <div>
                <strong className="text-slate-100 font-bold block mb-1">flex-wrap:</strong>
                <p className="text-slate-400 text-xs mb-1">Quebra de linhas automáticas:</p>
                <ul className="list-disc pl-4 space-y-1 text-xs">
                  <li><code>nowrap</code>: Mantém tudo em linha única (padrão).</li>
                  <li><code>wrap</code>: Permite quebrar em múltiplas linhas para baixo.</li>
                </ul>
              </div>
            </div>
          </div>
        );
      case 'grid':
        return (
          <div className="space-y-4 text-slate-300 text-xs md:text-sm animate-fade-in">
            <div className="p-3 bg-purple-950/20 border border-purple-500/20 rounded-lg">
              <h4 className="text-purple-400 font-bold mb-1 flex items-center gap-1.5 text-xs tracking-wider">
                <LayoutGrid className="w-3.5 h-3.5" /> ESTRUTURA CSS GRID
              </h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Ative com <code>display: grid;</code>. Permite controlar colunas e linhas ao mesmo tempo.
              </p>
            </div>

            <div className="space-y-2.5">
              <div>
                <strong className="text-slate-100 font-bold block mb-1">grid-template-columns / rows:</strong>
                <p className="text-slate-400 text-xs mb-1">Define larguras e alturas do grid:</p>
                <ul className="list-disc pl-4 space-y-1 text-xs">
                  <li><code>repeat(3, 1fr)</code>: 3 colunas de tamanhos iguais.</li>
                  <li><code>50px 1fr 50px</code>: Três blocos: extremidades fixas em 50px e meio flexível.</li>
                  <li><code>repeat(auto-fit, minmax(80px, 1fr))</code>: Colunas responsivas automáticas.</li>
                </ul>
              </div>

              <div>
                <strong className="text-slate-100 font-bold block mb-1">gap:</strong>
                <p className="text-slate-400 text-xs mb-1">Espaçamento místico entre células:</p>
                <ul className="list-disc pl-4 space-y-1 text-xs">
                  <li><code>gap: 20px;</code>: Adiciona 20px de espaçamento interno.</li>
                </ul>
              </div>

              <div>
                <strong className="text-slate-100 font-bold block mb-1">grid-column / grid-row (no elemento filho):</strong>
                <p className="text-slate-400 text-xs mb-1">Determina a expansão horizontal/vertical:</p>
                <ul className="list-disc pl-4 space-y-1 text-xs">
                  <li><code>grid-column: 1 / 3;</code>: O item vai da coluna 1 à linha de grade 3.</li>
                  <li><code>grid-row: 1 / 4;</code>: O item vai da linha vertical 1 à 4.</li>
                </ul>
              </div>

              <div>
                <strong className="text-slate-100 font-bold block mb-1">place-items:</strong>
                <p className="text-slate-400 text-xs mb-1">Centraliza conteúdo em cada quadrado:</p>
                <ul className="list-disc pl-4 space-y-1 text-xs">
                  <li><code>place-items: center;</code>: Centraliza total (horizontal e vertical).</li>
                </ul>
              </div>
            </div>
          </div>
        );
      case 'position':
        return (
          <div className="space-y-4 text-slate-300 text-xs md:text-sm animate-fade-in">
            <div className="p-3 bg-amber-950/20 border border-amber-500/20 rounded-lg">
              <h4 className="text-amber-400 font-bold mb-1 flex items-center gap-1.5 text-xs tracking-wider">
                <Layers className="w-3.5 h-3.5" /> REGRAS DE POSICIONAMENTO
              </h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Determina como as caixas se comportam na montagem tridimensional.
              </p>
            </div>

            <div className="space-y-2.5">
              <div>
                <strong className="text-slate-100 font-bold block mb-1">position: relative;</strong>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Posiciona o elemento em relação a ele mesmo. Move-se com coordenadas <code>top, left, right, bottom</code> sem quebrar o layout vizinho.
                </p>
              </div>

              <div>
                <strong className="text-slate-100 font-bold block mb-1">position: absolute;</strong>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Tira o elemento do fluxo original e o posiciona precisamente em relação ao primeiro contêiner pai que tenha <code>position: relative</code> (ou superior).
                </p>
              </div>

              <div>
                <strong className="text-slate-100 font-bold block mb-1">position: fixed;</strong>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Trava o elemento nas coordenadas da janela do navegador (viewport). Não sai do lugar mesmo com o scroll da página.
                </p>
              </div>

              <div>
                <strong className="text-slate-100 font-bold block mb-1">position: sticky;</strong>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Elemento desliza como <code>relative</code>, mas se fixa como <code>fixed</code> ao cruzar as coordenadas definidas (ex: <code>top: 0px;</code>).
                </p>
              </div>

              <div>
                <strong className="text-slate-100 font-bold block mb-1">z-index:</strong>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Camada tridimensional de sobreposição. Números maiores ficam na frente de números menores. Funciona apenas em elementos com posições declaradas.
                </p>
              </div>
            </div>
          </div>
        );
      case 'effects':
        return (
          <div className="space-y-4 text-slate-300 text-xs md:text-sm animate-fade-in">
            <div className="p-3 bg-emerald-950/20 border border-emerald-500/20 rounded-lg">
              <h4 className="text-emerald-400 font-bold mb-1 flex items-center gap-1.5 text-xs tracking-wider">
                <Award className="w-3.5 h-3.5" /> ALQUIMIA VISUAL & SELETORES
              </h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Transformações, pseudo-elementos e seletores inteligentes.
              </p>
            </div>

            <div className="space-y-2.5">
              <div>
                <strong className="text-slate-100 font-bold block mb-1">box-sizing: border-box;</strong>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Faz as bordas e preenchimentos ficarem inclusos no tamanho de largura e altura especificados, evitando estouros dimensionais na arena.
                </p>
              </div>

              <div>
                <strong className="text-slate-100 font-bold block mb-1">:nth-child(even) / (odd):</strong>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Filtro seletor inteligente para iluminar elementos específicos. <code>even</code> para posições pares e <code>odd</code> para posições ímpares.
                </p>
              </div>

              <div>
                <strong className="text-slate-100 font-bold block mb-1">::before / ::after:</strong>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Injeta um pseudo-elemento filho fantasma no início ou fim da caixa do HTML. Sempre necessita de <code>content: "";</code> para se materializar.
                </p>
              </div>

              <div>
                <strong className="text-slate-100 font-bold block mb-1">transform:</strong>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Modifica rotações (<code>rotate(180deg)</code>), redimensionamentos (<code>scale(0.5)</code>) ou translações espaciais.
                </p>
              </div>

              <div>
                <strong className="text-slate-100 font-bold block mb-1">transition:</strong>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Faz movimentos bruscos se tornarem suaves no tempo configurado (ex: <code>all 0.4s ease-in-out</code>).
                </p>
              </div>

              <div>
                <strong className="text-slate-100 font-bold block mb-1">animation:</strong>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Conecta o elemento a keyframes complexos para looping ou efeitos contínuos infinitos (ex: <code>spin 2s linear infinite</code>).
                </p>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="fixed inset-y-0 right-0 w-80 md:w-96 bg-slate-950/95 border-l-2 border-amber-600/60 z-50 flex flex-col shadow-2xl backdrop-blur-md animate-slide-in">
      {/* Cabeçalho do Livro de Runas */}
      <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-amber-500" />
          <span 
            className="text-amber-500 text-xs md:text-sm font-bold tracking-widest"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            LIVRO DE RUNAS CSS
          </span>
        </div>
        <button
          onClick={() => {
            soundFX.playClick();
            onClose();
          }}
          className="text-slate-400 hover:text-red-400 transition-colors p-1"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Tabs / Capítulos */}
      <div className="flex bg-slate-900 border-b border-slate-800 overflow-x-auto select-none">
        {(['flexbox', 'grid', 'position', 'effects'] as TabType[]).map((tab) => (
          <button
            key={tab}
            onClick={() => {
              soundFX.playClick();
              setActiveTab(tab);
            }}
            className={`flex-1 py-2 px-3 text-[10px] md:text-xs font-bold tracking-widest border-b-2 uppercase transition-all whitespace-nowrap ${
              activeTab === tab
                ? 'border-amber-500 text-amber-400 bg-slate-950/40'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {tab === 'effects' ? 'Efeitos' : tab}
          </button>
        ))}
      </div>

      {/* Conteúdo do Pergaminho Rúnico */}
      <div className="flex-1 overflow-y-auto p-4 md:p-5 custom-scrollbar bg-slate-950/40">
        {renderContent()}
      </div>

      {/* Roda de Notas no Rodapé */}
      <div className="p-4 border-t border-slate-900 bg-slate-900/20 text-center flex items-center gap-2 text-[10px] text-amber-500/80 font-bold select-none justify-center">
        <ShieldAlert className="w-3.5 h-3.5" />
        <span>"O CSS É SUA MAIOR ARMA DE BATALHA!"</span>
      </div>
    </div>
  );
}

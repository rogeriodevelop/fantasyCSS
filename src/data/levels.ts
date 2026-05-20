export interface TargetPosition {
  id: string;
  name: string;
  type: 'slime' | 'goblin' | 'golem' | 'dragon' | 'boss';
  hp: number;
  x: number; // Posição alvo sugerida em % (horizontal) na arena
  y: number; // Posição alvo sugerida em % (vertical) na arena
  style?: string; // Classe/Style customizado para Grid ou Absolute Positioning
}

export interface HeroConfig {
  id: string;
  name: string;
  type: 'knight' | 'mage' | 'rogue';
  hp: number;
  mp: number;
  style?: string; // Estilo inline para o herói se necessário
}

export interface Level {
  id: number;
  title: string;
  category: 'Flexbox' | 'CSS Grid' | 'Positioning' | 'Alquimia Visual';
  story: string;
  speaker: string;
  speakerAvatar: 'knight' | 'mage' | 'rogue' | 'wizard';
  tutorial: string;
  selector: string;
  properties: string[];
  defaultCode: string;
  solution: string;
  hint: string;
  targets: TargetPosition[];
  heroes: HeroConfig[];
  arenaStyle?: Record<string, string>;
  targetContainerStyle?: Record<string, string>;
}

export const levels: Level[] = [
  // ==================== REINO 1: FLEXBOX (1 a 10) ====================
  {
    id: 1,
    title: "O Avanço dos Slimes",
    category: "Flexbox",
    story: "Guerreiro! Um Slime gigante está vindo pela direita. Precisamos mover você até lá para bloquear o caminho antes que ele invada a nossa retaguarda!",
    speaker: "Sir Cedric (Cavaleiro)",
    speakerAvatar: "knight",
    tutorial: "A propriedade 'justify-content' alinha itens flexíveis ao longo do eixo principal (horizontal por padrão). Use 'flex-end' para empurrar o item até o final do eixo.",
    selector: "#arena-batalha",
    properties: ["justify-content"],
    defaultCode: "display: flex;\n  ",
    solution: "display: flex;\n  justify-content: flex-end;",
    hint: "Use 'justify-content: flex-end;' para mover o herói para a direita.",
    targets: [{ id: "slime-1", name: "Giga Slime", type: "slime", hp: 100, x: 92, y: 50 }],
    heroes: [{ id: "knight-1", name: "Sir Cedric", type: "knight", hp: 120, mp: 30 }]
  },
  {
    id: 2,
    title: "Flancos Vulneráveis",
    category: "Flexbox",
    story: "Inimigos detectados em ambas as pontas do bosque! Cavaleiro, proteja a esquerda; Ladra, cuide da direita. Vamos nos espalhar!",
    speaker: "Valaria (Maga)",
    speakerAvatar: "mage",
    tutorial: "A propriedade 'justify-content: space-between' distribui os itens igualmente ao longo do eixo horizontal, colocando o primeiro no início e o último no final.",
    selector: "#arena-batalha",
    properties: ["justify-content"],
    defaultCode: "display: flex;\n  ",
    solution: "display: flex;\n  justify-content: space-between;",
    hint: "Tente 'justify-content: space-between;' para afastar os heróis em direção aos cantos da arena.",
    targets: [
      { id: "gob-1", name: "Goblin Esquerdo", type: "goblin", hp: 80, x: 10, y: 50 },
      { id: "gob-2", name: "Goblin Direito", type: "goblin", hp: 80, x: 90, y: 50 }
    ],
    heroes: [
      { id: "knight-1", name: "Sir Cedric", type: "knight", hp: 120, mp: 30 },
      { id: "rogue-1", name: "Eldrin", type: "rogue", hp: 90, mp: 40 }
    ]
  },
  {
    id: 3,
    title: "Esconderijo Sob as Sombras",
    category: "Flexbox",
    story: "Gárgulas nos céus! O desfiladeiro é perigoso. Alinhe toda a nossa equipe na base do desfiladeiro para nos escondermos na sombra das rochas gigantes.",
    speaker: "Eldrin (Ladra)",
    speakerAvatar: "rogue",
    tutorial: "A propriedade 'align-items' controla o alinhamento dos itens ao longo do eixo cruzado (vertical por padrão). Use 'flex-end' para puxá-los para a base.",
    selector: "#arena-batalha",
    properties: ["align-items"],
    defaultCode: "display: flex;\n  justify-content: space-around;\n  ",
    solution: "display: flex;\n  justify-content: space-around;\n  align-items: flex-end;",
    hint: "Use 'align-items: flex-end;' para trazer todos os três heróis para a linha de baixo da arena.",
    targets: [
      { id: "gar-1", name: "Gárgula Alfa", type: "golem", hp: 150, x: 20, y: 80 },
      { id: "gar-2", name: "Gárgula Beta", type: "golem", hp: 150, x: 50, y: 80 },
      { id: "gar-3", name: "Gárgula Gama", type: "golem", hp: 150, x: 80, y: 80 }
    ],
    heroes: [
      { id: "knight-1", name: "Sir Cedric", type: "knight", hp: 120, mp: 30 },
      { id: "mage-1", name: "Valaria", type: "mage", hp: 80, mp: 100 },
      { id: "rogue-1", name: "Eldrin", type: "rogue", hp: 90, mp: 40 }
    ]
  },
  {
    id: 4,
    title: "A Escadaria da Torre",
    category: "Flexbox",
    story: "A escada de acesso à torre mágica é extremamente estreita. Precisamos nos alinhar um atrás do outro em formato de coluna vertical para passarmos um por um.",
    speaker: "Mago Ancião",
    speakerAvatar: "wizard",
    tutorial: "Use 'flex-direction' para alterar a direção do fluxo flexível de linha para coluna. 'flex-direction: column' muda o eixo principal para a vertical.",
    selector: "#arena-batalha",
    properties: ["flex-direction"],
    defaultCode: "display: flex;\n  ",
    solution: "display: flex;\n  flex-direction: column;",
    hint: "Defina 'flex-direction: column;' para empilhar seus aventureiros verticalmente.",
    targets: [
      { id: "slime-1", name: "Slime Rastejador 1", type: "slime", hp: 70, x: 50, y: 15 },
      { id: "slime-2", name: "Slime Rastejador 2", type: "slime", hp: 70, x: 50, y: 50 },
      { id: "slime-3", name: "Slime Rastejador 3", type: "slime", hp: 70, x: 50, y: 85 }
    ],
    heroes: [
      { id: "knight-1", name: "Sir Cedric", type: "knight", hp: 120, mp: 30 },
      { id: "mage-1", name: "Valaria", type: "mage", hp: 80, mp: 100 },
      { id: "rogue-1", name: "Eldrin", type: "rogue", hp: 90, mp: 40 }
    ],
    arenaStyle: { justifyContent: "space-around" }
  },
  {
    id: 5,
    title: "Inversão Tática",
    category: "Flexbox",
    story: "Emboscada! Monstros atacaram por trás. Mago e Ladra, deem a volta imediatamente para mudar a linha de combate para que o Mago lidere o contra-ataque na frente!",
    speaker: "Valaria (Maga)",
    speakerAvatar: "mage",
    tutorial: "A direção 'row-reverse' mantém os heróis alinhados horizontalmente, mas inverte a ordem em que aparecem no fluxo, colocando o último no começo.",
    selector: "#arena-batalha",
    properties: ["flex-direction"],
    defaultCode: "display: flex;\n  ",
    solution: "display: flex;\n  flex-direction: row-reverse;",
    hint: "Use 'flex-direction: row-reverse;' para espelhar a ordem da equipe horizontalmente.",
    targets: [
      { id: "gob-1", name: "Chefe Goblin", type: "goblin", hp: 120, x: 15, y: 50 },
      { id: "gob-2", name: "Xamã Goblin", type: "goblin", hp: 90, x: 85, y: 50 }
    ],
    heroes: [
      { id: "knight-1", name: "Sir Cedric", type: "knight", hp: 120, mp: 30 },
      { id: "mage-1", name: "Valaria", type: "mage", hp: 80, mp: 100 }
    ],
    arenaStyle: { justifyContent: "space-between" }
  },
  {
    id: 6,
    title: "O Ponto Focal de Cura",
    category: "Flexbox",
    story: "Um círculo místico de restauração de mana! Mágico, você precisa se posicionar exatamente no centro geométrico da arena para carregar seu feitiço supremo.",
    speaker: "Mago Ancião",
    speakerAvatar: "wizard",
    tutorial: "A centralização total de um elemento pode ser alcançada com a combinação de 'justify-content: center' (horizontal) e 'align-items: center' (vertical).",
    selector: "#arena-batalha",
    properties: ["justify-content", "align-items"],
    defaultCode: "display: flex;\n  ",
    solution: "display: flex;\n  justify-content: center;\n  align-items: center;",
    hint: "Use 'justify-content: center;' e 'align-items: center;' ao mesmo tempo.",
    targets: [{ id: "altar", name: "Círculo de Cura", type: "golem", hp: 100, x: 50, y: 50 }],
    heroes: [{ id: "mage-1", name: "Valaria", type: "mage", hp: 80, mp: 100 }]
  },
  {
    id: 7,
    title: "A Ponte Desmoronando",
    category: "Flexbox",
    story: "O dragão está disparando bolas de fogo sobre nossa ponte larga! Se ficarmos todos espremidos em uma única linha horizontal, cairemos juntos. Vamos nos quebrar em múltiplas linhas!",
    speaker: "Eldrin (Ladra)",
    speakerAvatar: "rogue",
    tutorial: "Por padrão, itens Flex tentam se espremer em uma única linha. Use 'flex-wrap: wrap' para permitir que os itens quebrem de linha quando o espaço acaba.",
    selector: "#arena-batalha",
    properties: ["flex-wrap"],
    defaultCode: "display: flex;\n  width: 100%;\n  ",
    solution: "display: flex;\n  flex-wrap: wrap;",
    hint: "Adicione 'flex-wrap: wrap;' para permitir a quebra e distribuição adequada dos heróis em mais de uma linha.",
    targets: [
      { id: "t-1", name: "Alvo Flanco 1", type: "slime", hp: 100, x: 25, y: 25 },
      { id: "t-2", name: "Alvo Flanco 2", type: "slime", hp: 100, x: 75, y: 25 },
      { id: "t-3", name: "Alvo Flanco 3", type: "slime", hp: 100, x: 50, y: 75 }
    ],
    heroes: [
      { id: "knight-1", name: "Sir Cedric", type: "knight", hp: 120, mp: 30, style: "width: 45%; margin: 5px;" },
      { id: "mage-1", name: "Valaria", type: "mage", hp: 80, mp: 100, style: "width: 45%; margin: 5px;" },
      { id: "rogue-1", name: "Eldrin", type: "rogue", hp: 90, mp: 40, style: "width: 90%; margin: 5px;" }
    ]
  },
  {
    id: 8,
    title: "Muralha de Duas Camadas",
    category: "Flexbox",
    story: "Temos dois pelotões. O primeiro pelotão cobrirá a parte superior do muro e o segundo pelotão cobrirá a base. Precisamos de espaço uniforme entre as duas linhas de defesa!",
    speaker: "Sir Cedric (Cavaleiro)",
    speakerAvatar: "knight",
    tutorial: "A propriedade 'align-content' é utilizada para alinhar múltiplas linhas de itens quando há quebras (wrap). Use 'align-content: space-between' para afastar as linhas para as pontas verticais.",
    selector: "#arena-batalha",
    properties: ["align-content", "flex-wrap"],
    defaultCode: "display: flex;\n  flex-wrap: wrap;\n  ",
    solution: "display: flex;\n  flex-wrap: wrap;\n  align-content: space-between;",
    hint: "Use 'align-content: space-between;' para afastar as duas fileiras de heróis para o topo e a base.",
    targets: [
      { id: "t-1", name: "Muro Superior A", type: "goblin", hp: 90, x: 20, y: 15 },
      { id: "t-2", name: "Muro Superior B", type: "goblin", hp: 90, x: 80, y: 15 },
      { id: "t-3", name: "Muro Inferior A", type: "goblin", hp: 90, x: 20, y: 85 },
      { id: "t-4", name: "Muro Inferior B", type: "goblin", hp: 90, x: 80, y: 85 }
    ],
    heroes: [
      { id: "k-1", name: "Guerreiro 1", type: "knight", hp: 100, mp: 0, style: "width: 40%; margin: 5px;" },
      { id: "k-2", name: "Guerreiro 2", type: "knight", hp: 100, mp: 0, style: "width: 40%; margin: 5px;" },
      { id: "m-1", name: "Maga 1", type: "mage", hp: 80, mp: 50, style: "width: 40%; margin: 5px;" },
      { id: "m-2", name: "Maga 2", type: "mage", hp: 80, mp: 50, style: "width: 40%; margin: 5px;" }
    ],
    arenaStyle: { justifyContent: "space-between" }
  },
  {
    id: 9,
    title: "O Salto do Escudo",
    category: "Flexbox",
    story: "Um pedregulho gigante caindo sobre a cabeça da Maga! Cavaleiro, mude o seu alinhamento individual para saltar e interceptar o perigo no alto, deixando a Maga em segurança abaixo.",
    speaker: "Valaria (Maga)",
    speakerAvatar: "mage",
    tutorial: "A propriedade 'align-self' permite sobrescrever o 'align-items' global para um único elemento flexível. Use 'align-self: flex-start' no Guerreiro para colocá-lo no topo.",
    selector: "#herói-cavaleiro",
    properties: ["align-self"],
    defaultCode: "/* Aplique a regra no herói específico */\n  align-self: ",
    solution: "align-self: flex-start;",
    hint: "Adicione 'align-self: flex-start;' no arquivo CSS para fazer o guerreiro pular de forma independente.",
    targets: [
      { id: "proj-1", name: "Pedra Caindo", type: "golem", hp: 100, x: 25, y: 15 },
      { id: "safe-1", name: "Maga Segura", type: "slime", hp: 1, x: 75, y: 85 }
    ],
    heroes: [
      { id: "knight-1", name: "Sir Cedric", type: "knight", hp: 120, mp: 30, style: "align-self: auto;" },
      { id: "mage-1", name: "Valaria", type: "mage", hp: 80, mp: 100, style: "align-self: flex-end;" }
    ],
    arenaStyle: { display: "flex", justifyContent: "space-around", alignItems: "flex-end" }
  },
  {
    id: 10,
    title: "Tática de Infiltração",
    category: "Flexbox",
    story: "A Ladra precisa passar para o início do fluxo de combate para desarmar as adagas do Golem de Pedra antes que nosso Cavaleiro avance!",
    speaker: "Eldrin (Ladra)",
    speakerAvatar: "rogue",
    tutorial: "Por padrão, itens Flex são renderizados na ordem do código. A propriedade 'order' altera isso. Valores menores (negativos como -1) movem o item para frente.",
    selector: "#herói-ladra",
    properties: ["order"],
    defaultCode: "/* Reposicione a ladra */\n  order: ",
    solution: "order: -1;",
    hint: "Use 'order: -1;' para forçar a Ladra a passar na frente do Cavaleiro na ordem de renderização.",
    targets: [
      { id: "t-1", name: "Ladra Furtiva", type: "slime", hp: 1, x: 25, y: 50 },
      { id: "t-2", name: "Cavaleiro Apoio", type: "slime", hp: 1, x: 75, y: 50 }
    ],
    heroes: [
      { id: "knight-1", name: "Sir Cedric", type: "knight", hp: 120, mp: 30, style: "order: 0;" },
      { id: "rogue-1", name: "Eldrin", type: "rogue", hp: 90, mp: 40, style: "order: 0;" }
    ],
    arenaStyle: { display: "flex", justifyContent: "space-around", alignItems: "center" }
  },

  // ==================== REINO 2: CSS GRID (11 a 18) ====================
  {
    id: 11,
    title: "As Runas de Pressão",
    category: "CSS Grid",
    story: "Entramos no Templo do Grid! Para abrir os portões de ferro, devemos acionar 3 placas de pressão paralelas na mesma linha. Divida o chão em 3 colunas de tamanhos iguais.",
    speaker: "Mago Ancião",
    speakerAvatar: "wizard",
    tutorial: "CSS Grid cria layouts bidimensionais. 'grid-template-columns' define o número e largura das colunas. Use 'repeat(3, 1fr)' para criar 3 colunas iguais.",
    selector: "#arena-batalha",
    properties: ["display", "grid-template-columns"],
    defaultCode: "display: grid;\n  ",
    solution: "display: grid;\n  grid-template-columns: repeat(3, 1fr);",
    hint: "Tente usar 'display: grid;' com 'grid-template-columns: repeat(3, 1fr);'.",
    targets: [
      { id: "r-1", name: "Runa Esquerda", type: "slime", hp: 50, x: 16.6, y: 50, style: "grid-column: 1; grid-row: 1;" },
      { id: "r-2", name: "Runa Central", type: "slime", hp: 50, x: 50, y: 50, style: "grid-column: 2; grid-row: 1;" },
      { id: "r-3", name: "Runa Direita", type: "slime", hp: 50, x: 83.3, y: 50, style: "grid-column: 3; grid-row: 1;" }
    ],
    heroes: [
      { id: "knight-1", name: "Sir Cedric", type: "knight", hp: 100, mp: 0, style: "grid-column: 1; grid-row: 1;" },
      { id: "mage-1", name: "Valaria", type: "mage", hp: 80, mp: 50, style: "grid-column: 2; grid-row: 1;" },
      { id: "rogue-1", name: "Eldrin", type: "rogue", hp: 90, mp: 20, style: "grid-column: 3; grid-row: 1;" }
    ],
    arenaStyle: { display: "grid", gridTemplateColumns: "1fr" }
  },
  {
    id: 12,
    title: "As Câmaras de Pedra",
    category: "CSS Grid",
    story: "Há divisórias de salas verticais na masmorra. Vamos estruturar nosso tabuleiro em 3 linhas horizontais onde o meio é espaçoso e o topo e base são menores.",
    speaker: "Eldrin (Ladra)",
    speakerAvatar: "rogue",
    tutorial: "A propriedade 'grid-template-rows' define o dimensionamento das linhas verticais. Use alturas específicas (por exemplo, 60px 1fr 60px) para acomodar os aventureiros.",
    selector: "#arena-batalha",
    properties: ["display", "grid-template-rows"],
    defaultCode: "display: grid;\n  grid-template-columns: 1fr;\n  ",
    solution: "display: grid;\n  grid-template-columns: 1fr;\n  grid-template-rows: 60px 1fr 60px;",
    hint: "Use 'grid-template-rows: 60px 1fr 60px;' para ajustar o grid vertical.",
    targets: [
      { id: "c-1", name: "Guarda Superior", type: "goblin", hp: 10, x: 50, y: 10, style: "grid-column: 1; grid-row: 1;" },
      { id: "c-2", name: "Foco Principal", type: "golem", hp: 100, x: 50, y: 50, style: "grid-column: 1; grid-row: 2;" },
      { id: "c-3", name: "Sentinela Inferior", type: "goblin", hp: 10, x: 50, y: 90, style: "grid-column: 1; grid-row: 3;" }
    ],
    heroes: [
      { id: "rogue-1", name: "Eldrin", type: "rogue", hp: 90, mp: 40, style: "grid-row: 1;" },
      { id: "knight-1", name: "Sir Cedric", type: "knight", hp: 120, mp: 30, style: "grid-row: 2;" },
      { id: "mage-1", name: "Valaria", type: "mage", hp: 80, mp: 100, style: "grid-row: 3;" }
    ],
    arenaStyle: { display: "grid", gridTemplateColumns: "1fr", gridTemplateRows: "1fr 1fr 1fr" }
  },
  {
    id: 13,
    title: "A Jaula do Golem Gigante",
    category: "CSS Grid",
    story: "Um Golem Gigante está furioso! Cavaleiro, posicione as colunas da sua rede de contenção mágica de forma que ela se expanda por toda a largura horizontal da arena (do bloco 1 ao 4) para prendê-lo.",
    speaker: "Sir Cedric (Cavaleiro)",
    speakerAvatar: "knight",
    tutorial: "Podemos esticar elementos em várias colunas do Grid com a propriedade 'grid-column-start' e 'grid-column-end', ou de forma abreviada: 'grid-column: 1 / 4'.",
    selector: "#herói-cavaleiro",
    properties: ["grid-column"],
    defaultCode: "/* Estique o Cavaleiro do grid-line 1 ao 4 */\n  grid-column: ",
    solution: "grid-column: 1 / 4;",
    hint: "Use 'grid-column: 1 / 4;' para esticar o tamanho horizontal do herói.",
    targets: [{ id: "golem-big", name: "Megalito Golem", type: "golem", hp: 200, x: 50, y: 50, style: "grid-column: 1 / 4; grid-row: 1;" }],
    heroes: [{ id: "knight-1", name: "Sir Cedric", type: "knight", hp: 120, mp: 30, style: "grid-column: 1; grid-row: 1; width: 100%;" }],
    arenaStyle: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gridTemplateRows: "1fr" }
  },
  {
    id: 14,
    title: "Pilar Protetor de Lava",
    category: "CSS Grid",
    story: "A lava está escorrendo pelas colunas centrais! Maga, ative o seu pilar de gelo vertical que se estende da linha vertical 1 à 4 para congelar todo o fluxo vertical de fogo.",
    speaker: "Valaria (Maga)",
    speakerAvatar: "mage",
    tutorial: "Similar às colunas, a propriedade 'grid-row' permite esticar um elemento verticalmente através de múltiplas linhas: 'grid-row: 1 / 4' se expande da linha de grade 1 até a 4.",
    selector: "#herói-maga",
    properties: ["grid-row"],
    defaultCode: "/* Estique a Maga verticalmente */\n  grid-row: ",
    solution: "grid-row: 1 / 4;",
    hint: "Escreva 'grid-row: 1 / 4;' para estender a Maga verticalmente no Grid.",
    targets: [{ id: "lava-wall", name: "Fluxo de Lava", type: "dragon", hp: 150, x: 50, y: 50, style: "grid-column: 1; grid-row: 1 / 4;" }],
    heroes: [{ id: "mage-1", name: "Valaria", type: "mage", hp: 80, mp: 100, style: "grid-column: 1; grid-row: 1; height: 100%;" }],
    arenaStyle: { display: "grid", gridTemplateColumns: "1fr", gridTemplateRows: "repeat(3, 1fr)" }
  },
  {
    id: 15,
    title: "O Templo dos Elementos",
    category: "CSS Grid",
    story: "Para ativar o altar elemental, precisamos colocar a Maga na zona de 'Fogo' e a Ladra na zona de 'Sombras'. Vamos estruturar o Grid por nomes de áreas mágicas!",
    speaker: "Mago Ancião",
    speakerAvatar: "wizard",
    tutorial: "A propriedade 'grid-template-areas' permite desenhar visualmente o layout usando strings nomeadas. Use nomes específicos nas colunas e depois associe os heróis com 'grid-area'.",
    selector: "#arena-batalha",
    properties: ["grid-template-areas"],
    defaultCode: "display: grid;\n  grid-template-areas:\n    \"fogo sombras\";\n  ",
    solution: "display: grid;\n  grid-template-areas:\n    \"fogo sombras\";",
    hint: "Configure a Maga para 'grid-area: fogo;' e a Ladra para 'grid-area: sombras;'.",
    targets: [
      { id: "fogo-altar", name: "Altar Fogo", type: "slime", hp: 10, x: 25, y: 50, style: "grid-area: fogo;" },
      { id: "sombras-altar", name: "Altar Sombras", type: "slime", hp: 10, x: 75, y: 50, style: "grid-area: sombras;" }
    ],
    heroes: [
      { id: "mage-1", name: "Valaria", type: "mage", hp: 80, mp: 100, style: "grid-area: fogo;" },
      { id: "rogue-1", name: "Eldrin", type: "rogue", hp: 90, mp: 40, style: "grid-area: sombras;" }
    ],
    arenaStyle: { display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "1fr" }
  },
  {
    id: 16,
    title: "O Campo de Armadilhas",
    category: "CSS Grid",
    story: "A sala à frente está cheia de minas explosivas! Para evitar acioná-las, crie um espaçamento protetor (um espaço místico) de 30 pixels entre cada bloco do nosso Grid.",
    speaker: "Sir Cedric (Cavaleiro)",
    speakerAvatar: "knight",
    tutorial: "A propriedade 'gap' (ou 'grid-gap') cria um espaçamento uniforme entre todas as linhas e colunas de um grid, sem adicionar padding nas extremidades.",
    selector: "#arena-batalha",
    properties: ["gap"],
    defaultCode: "display: grid;\n  grid-template-columns: 1fr 1fr;\n  ",
    solution: "display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 30px;",
    hint: "Adicione 'gap: 30px;' no contêiner para afastar as plataformas.",
    targets: [
      { id: "safe-p1", name: "Plataforma A", type: "slime", hp: 1, x: 20, y: 50, style: "grid-column: 1;" },
      { id: "safe-p2", name: "Plataforma B", type: "slime", hp: 1, x: 80, y: 50, style: "grid-column: 2;" }
    ],
    heroes: [
      { id: "knight-1", name: "Sir Cedric", type: "knight", hp: 120, mp: 30, style: "grid-column: 1;" },
      { id: "rogue-1", name: "Eldrin", type: "rogue", hp: 90, mp: 40, style: "grid-column: 2;" }
    ],
    arenaStyle: { display: "grid", gridTemplateColumns: "1fr 1fr" }
  },
  {
    id: 17,
    title: "O Ponto Místico Central",
    category: "CSS Grid",
    story: "Os três amuletos mágicos estão flutuando de forma descentralizada. Vamos centralizar todos de uma só vez, tanto no eixo horizontal quanto vertical em cada bloco do Grid!",
    speaker: "Mago Ancião",
    speakerAvatar: "wizard",
    tutorial: "Em CSS Grid, podemos centralizar rapidamente o alinhamento de todos os blocos filhos com a propriedade abreviada 'place-items: center;'.",
    selector: "#arena-batalha",
    properties: ["place-items"],
    defaultCode: "display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  ",
    solution: "display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  place-items: center;",
    hint: "Escreva 'place-items: center;' para fazer todos os aventureiros ficarem no meio exato de suas células de grade.",
    targets: [
      { id: "p-1", name: "Ponto Alinhado A", type: "slime", hp: 50, x: 16.6, y: 50, style: "grid-column: 1;" },
      { id: "p-2", name: "Ponto Alinhado B", type: "slime", hp: 50, x: 50, y: 50, style: "grid-column: 2;" },
      { id: "p-3", name: "Ponto Alinhado C", type: "slime", hp: 50, x: 83.3, y: 50, style: "grid-column: 3;" }
    ],
    heroes: [
      { id: "knight-1", name: "Sir Cedric", type: "knight", hp: 120, mp: 30, style: "grid-column: 1;" },
      { id: "mage-1", name: "Valaria", type: "mage", hp: 80, mp: 100, style: "grid-column: 2;" },
      { id: "rogue-1", name: "Eldrin", type: "rogue", hp: 90, mp: 40, style: "grid-column: 3;" }
    ],
    arenaStyle: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)" }
  },
  {
    id: 18,
    title: "A Biblioteca Mágica",
    category: "CSS Grid",
    story: "Chegamos à Biblioteca! As prateleiras mágicas de pergaminhos se redimensionam sozinhas. Use o truque místico do autofill com tamanho mínimo de 80px.",
    speaker: "Valaria (Maga)",
    speakerAvatar: "mage",
    tutorial: "A linha 'grid-template-columns: repeat(auto-fit, minmax(80px, 1fr))' cria uma grade flexível incrível que se adapta sozinha e quebra colunas de forma responsiva.",
    selector: "#arena-batalha",
    properties: ["grid-template-columns"],
    defaultCode: "display: grid;\n  ",
    solution: "display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(80px, 1fr));",
    hint: "Escreva 'grid-template-columns: repeat(auto-fit, minmax(80px, 1fr));' para concluir o ritual.",
    targets: [
      { id: "sh-1", name: "Pergaminho 1", type: "slime", hp: 1, x: 20, y: 50, style: "grid-column: 1;" },
      { id: "sh-2", name: "Pergaminho 2", type: "slime", hp: 1, x: 50, y: 50, style: "grid-column: 2;" },
      { id: "sh-3", name: "Pergaminho 3", type: "slime", hp: 1, x: 80, y: 50, style: "grid-column: 3;" }
    ],
    heroes: [
      { id: "knight-1", name: "Sir Cedric", type: "knight", hp: 120, mp: 30 },
      { id: "mage-1", name: "Valaria", type: "mage", hp: 80, mp: 100 },
      { id: "rogue-1", name: "Eldrin", type: "rogue", hp: 90, mp: 40 }
    ],
    arenaStyle: { display: "grid" }
  },

  // ==================== REINO 3: POSITIONING (19 a 23) ====================
  {
    id: 19,
    title: "O Desvio de Armadilha",
    category: "Positioning",
    story: "Uma lança gigante de ferro foi disparada do teto! Ladra, ative seu deslocamento relativo para mover seu corpo 40 pixels para a esquerda sem afetar o resto da equipe.",
    speaker: "Eldrin (Ladra)",
    speakerAvatar: "rogue",
    tutorial: "A propriedade 'position: relative' desloca um item do seu fluxo de renderização original sem deixar buracos e sem influenciar na posição de outros vizinhos.",
    selector: "#herói-ladra",
    properties: ["position", "right"],
    defaultCode: "/* Desloque a ladra de forma relativa */\n  position: relative;\n  ",
    solution: "position: relative;\n  left: -40px;",
    hint: "Você pode usar 'left: -40px;' ou 'right: 40px;' em conjunto com 'position: relative;' para dar o passo para o lado.",
    targets: [
      { id: "tra-1", name: "Ponto Seguro", type: "slime", hp: 1, x: 25, y: 50 },
      { id: "tra-2", name: "Cavaleiro Seguro", type: "slime", hp: 1, x: 75, y: 50 }
    ],
    heroes: [
      { id: "rogue-1", name: "Eldrin", type: "rogue", hp: 90, mp: 40, style: "position: relative;" },
      { id: "knight-1", name: "Sir Cedric", type: "knight", hp: 120, mp: 30 }
    ],
    arenaStyle: { display: "flex", justifyContent: "space-around" }
  },
  {
    id: 20,
    title: "A Sentinela no Mirante",
    category: "Positioning",
    story: "Inimigos detectados! Arqueira, suba até o mirante da torre e use o posicionamento absoluto com coordenadas de 20px do topo e da direita da arena.",
    speaker: "Sir Cedric (Cavaleiro)",
    speakerAvatar: "knight",
    tutorial: "A propriedade 'position: absolute' remove o item do fluxo normal e o posiciona precisamente em relação ao seu contêiner pai mais próximo que possua 'position: relative'.",
    selector: "#herói-ladra",
    properties: ["position", "top", "right"],
    defaultCode: "/* Mova para o topo-direito absoluto */\n  position: absolute;\n  ",
    solution: "position: absolute;\n  top: 20px;\n  right: 20px;",
    hint: "Use 'position: absolute; top: 20px; right: 20px;' no editor do CSS.",
    targets: [{ id: "spot-1", name: "Mirante", type: "goblin", hp: 80, x: 90, y: 10, style: "position: absolute; top: 20px; right: 20px;" }],
    heroes: [{ id: "rogue-1", name: "Eldrin", type: "rogue", hp: 90, mp: 40, style: "position: absolute;" }],
    arenaStyle: { position: "relative" }
  },
  {
    id: 21,
    title: "Amuleto Fixo na Tela",
    category: "Positioning",
    story: "Um terremoto místico está agitando a masmorra! Mago, conjure o amuleto protetor fixo no topo esquerdo do visor da tela, garantindo que ele não role junto com a página.",
    speaker: "Mago Ancião",
    speakerAvatar: "wizard",
    tutorial: "A propriedade 'position: fixed' posiciona o elemento em relação direta à janela de visualização do navegador (viewport), mantendo-o fixo mesmo durante a rolagem de tela.",
    selector: "#herói-maga",
    properties: ["position", "top", "left"],
    defaultCode: "position: fixed;\n  ",
    solution: "position: fixed;\n  top: 10px;\n  left: 10px;",
    hint: "Defina 'position: fixed; top: 10px; left: 10px;' para travar o amuleto mágica na tela.",
    targets: [{ id: "fix-1", name: "Espaço Fixo", type: "slime", hp: 1, x: 5, y: 5, style: "position: fixed; top: 10px; left: 10px;" }],
    heroes: [{ id: "mage-1", name: "Valaria", type: "mage", hp: 80, mp: 100 }],
    arenaStyle: { position: "relative" }
  },
  {
    id: 22,
    title: "Plataforma Travável",
    category: "Positioning",
    story: "Esta subida vertical é repleta de espinhos. Cavaleiro, crie uma plataforma que role normalmente com a montanha, mas que trave instantaneamente no topo místico assim que alcançarmos a borda superior.",
    speaker: "Sir Cedric (Cavaleiro)",
    speakerAvatar: "knight",
    tutorial: "A propriedade 'position: sticky' é um híbrido entre relativo e fixo. Ele se comporta como relativo até que cruze o limiar definido (como 'top: 0'), quando se torna fixo.",
    selector: "#herói-cavaleiro",
    properties: ["position", "top"],
    defaultCode: "position: sticky;\n  ",
    solution: "position: sticky;\n  top: 0px;",
    hint: "Use 'position: sticky; top: 0px;' para prender a plataforma do herói no topo do scroll.",
    targets: [{ id: "st-1", name: "Topo Pegajoso", type: "golem", hp: 50, x: 50, y: 10, style: "position: sticky; top: 0px;" }],
    heroes: [{ id: "knight-1", name: "Sir Cedric", type: "knight", hp: 120, mp: 30 }],
    arenaStyle: { position: "relative" }
  },
  {
    id: 23,
    title: "A Barreira Dimensional",
    category: "Positioning",
    story: "Um Golem Negro usou magia sombria para colocar uma parede ilusória na nossa frente! Cavaleiro, use a força dimensional do z-index para cruzar a camada visual e atacar o inimigo por trás do muro.",
    speaker: "Sir Cedric (Cavaleiro)",
    speakerAvatar: "knight",
    tutorial: "A propriedade 'z-index' controla a ordem tridimensional de empilhamento vertical de itens com posição relativa, absoluta ou fixa. Valores maiores aparecem no topo.",
    selector: "#herói-cavaleiro",
    properties: ["z-index", "position"],
    defaultCode: "position: relative;\n  ",
    solution: "position: relative;\n  z-index: 10;",
    hint: "Você deve definir 'position: relative;' antes de usar 'z-index: 10;' para que a profundidade visual funcione.",
    targets: [{ id: "t-shadow", name: "Mago Oculto", type: "goblin", hp: 100, x: 50, y: 50 }],
    heroes: [{ id: "knight-1", name: "Sir Cedric", type: "knight", hp: 120, mp: 30, style: "position: relative; z-index: 1;" }],
    arenaStyle: { display: "flex", justifyContent: "center", alignItems: "center" }
  },

  // ==================== REINO 4: ALQUIMIA VISUAL (24 a 30) ====================
  {
    id: 24,
    title: "O Escudo do Tamanho Perfeito",
    category: "Alquimia Visual",
    story: "Guerreiro! Sua nova armadura de metal expandiu devido a um feitiço de ferrugem! Ajuste a propriedade de cálculo de tamanho para que o preenchimento (padding) e a borda grossa não estourem as dimensões da jaula.",
    speaker: "Sir Cedric (Cavaleiro)",
    speakerAvatar: "knight",
    tutorial: "A regra 'box-sizing: border-box' diz ao navegador para incluir qualquer preenchimento (padding) e borda no tamanho total (width/height) do elemento, evitando que ele estoure.",
    selector: "#herói-cavaleiro",
    properties: ["box-sizing"],
    defaultCode: "width: 100px;\n  padding: 20px;\n  border: 5px solid gold;\n  ",
    solution: "width: 100px;\n  padding: 20px;\n  border: 5px solid gold;\n  box-sizing: border-box;",
    hint: "Escreva 'box-sizing: border-box;' para ajustar o cálculo dimensional real do escudo.",
    targets: [{ id: "box-t", name: "Fresta de Encaixe", type: "slime", hp: 10, x: 50, y: 50 }],
    heroes: [{ id: "knight-1", name: "Sir Cedric", type: "knight", hp: 120, mp: 30, style: "width: 100px; padding: 20px; border: 5px solid gold;" }],
    arenaStyle: { display: "flex", justifyContent: "center", alignItems: "center" }
  },
  {
    id: 25,
    title: "Contenção do Gás Tóxico",
    category: "Alquimia Visual",
    story: "O Alquimista quebrou um frasco de veneno! O gás verde está transbordando dos limites da parede da sala. Use a magia do confinamento para esconder o veneno transbordado do nosso campo visual.",
    speaker: "Valaria (Maga)",
    speakerAvatar: "mage",
    tutorial: "A propriedade 'overflow' define o que acontece com elementos que estouram o contêiner pai. Use 'overflow: hidden' para cortar visualmente o conteúdo excedente.",
    selector: "#arena-batalha",
    properties: ["overflow"],
    defaultCode: "display: flex;\n  justify-content: center;\n  ",
    solution: "display: flex;\n  justify-content: center;\n  overflow: hidden;",
    hint: "Use 'overflow: hidden;' para prender o transbordo das emanações tóxicas dentro da arena.",
    targets: [{ id: "gas-target", name: "Câmara Estanque", type: "golem", hp: 120, x: 50, y: 50 }],
    heroes: [{ id: "mage-1", name: "Valaria", type: "mage", hp: 80, mp: 100, style: "font-size: 2rem;" }]
  },
  {
    id: 26,
    title: "O Padrão das Runas Douradas",
    category: "Alquimia Visual",
    story: "Estamos em frente ao templo selado! Há várias placas de pedra no chão. Para destrancá-lo, o feitiço místico só deve iluminar e ativar as placas de pedra de ordem PAR (even).",
    speaker: "Mago Ancião",
    speakerAvatar: "wizard",
    tutorial: "A pseudoclasse ':nth-child(even)' (ou ':nth-child(2n)') permite selecionar apenas elementos pares dentro de uma sequência de blocos filhos vizinhos.",
    selector: ".plataforma:nth-child",
    properties: [":nth-child"],
    defaultCode: "/* Selecione as plataformas pares */\n.plataforma:nth-child(",
    solution: ".plataforma:nth-child(even)",
    hint: "Escreva ':nth-child(even)' ou ':nth-child(2n)' para concluir o ritual místico de iluminação das runas.",
    targets: [
      { id: "e-1", name: "Runa Par A", type: "slime", hp: 10, x: 25, y: 50 },
      { id: "e-2", name: "Runa Par B", type: "slime", hp: 10, x: 75, y: 50 }
    ],
    heroes: [
      { id: "h-p1", name: "Plataforma 1 (Ímpar)", type: "knight", hp: 100, mp: 0, style: "filter: opacity(0.3);" },
      { id: "h-p2", name: "Plataforma 2 (Par)", type: "mage", hp: 100, mp: 50 },
      { id: "h-p3", name: "Plataforma 3 (Ímpar)", type: "knight", hp: 100, mp: 0, style: "filter: opacity(0.3);" },
      { id: "h-p4", name: "Plataforma 4 (Par)", type: "rogue", hp: 100, mp: 50 }
    ],
    arenaStyle: { display: "flex", justifyContent: "space-around", alignItems: "center" }
  },
  {
    id: 27,
    title: "Auras Invocadoras",
    category: "Alquimia Visual",
    story: "O Golem blindado é muito resistente! Maga, use a técnica do pseudoelemento 'before' para injetar uma aura de gelo azulada à esquerda do Cavaleiro antes que ele golpeie.",
    speaker: "Valaria (Maga)",
    speakerAvatar: "mage",
    tutorial: "Pseudoelementos '::before' e '::after' criam elementos filhos falsos no início ou no fim do elemento HTML sem poluir a árvore DOM. Sempre exigem a propriedade 'content: \"\";'.",
    selector: ".hero-element::before",
    properties: ["content", "background"],
    defaultCode: ".hero-element::before {\n  content: \"\";\n  display: inline-block;\n  ",
    solution: ".hero-element::before {\n  content: \"❄️\";\n  display: inline-block;\n}",
    hint: "Certifique-se de preencher a propriedade 'content' com algum caractere (como um emoji ou palavra mística) para ver o pseudoelemento aparecer.",
    targets: [{ id: "t-before", name: "Guerreiro com Aura", type: "golem", hp: 80, x: 50, y: 50 }],
    heroes: [{ id: "knight-1", name: "Sir Cedric", type: "knight", hp: 120, mp: 30 }],
    arenaStyle: { display: "flex", justifyContent: "center", alignItems: "center" }
  },
  {
    id: 28,
    title: "O Portal dos Espelhos",
    category: "Alquimia Visual",
    story: "Um ataque de bola de fogo do Golem está vindo! Ative o espelhamento do portal do Cavaleiro reduzindo seu tamanho pela metade e girando-o em 180 graus para repelir a rajada de fogo de volta.",
    speaker: "Sir Cedric (Cavaleiro)",
    speakerAvatar: "knight",
    tutorial: "A propriedade 'transform' executa transformações no espaço. Use 'rotate(180deg)' para girar e 'scale(0.5)' para redimensionar o elemento sem quebrar a estrutura do layout.",
    selector: "#herói-cavaleiro",
    properties: ["transform"],
    defaultCode: "transform: ",
    solution: "transform: rotate(180deg) scale(0.5);",
    hint: "Escreva 'transform: rotate(180deg) scale(0.5);' no painel de edição do CSS.",
    targets: [{ id: "rot-1", name: "Portal Espelhado", type: "slime", hp: 50, x: 50, y: 50 }],
    heroes: [{ id: "knight-1", name: "Sir Cedric", type: "knight", hp: 120, mp: 30 }],
    arenaStyle: { display: "flex", justifyContent: "center", alignItems: "center" }
  },
  {
    id: 29,
    title: "A Investida Suave",
    category: "Alquimia Visual",
    story: "A Ladra está pronta para golpear por trás! Para que seu avanço não seja brusco e assuste os guardas, suavize as transições físicas de movimento em 0.4 segundos.",
    speaker: "Eldrin (Ladra)",
    speakerAvatar: "rogue",
    tutorial: "A propriedade 'transition' controla a interpolação suave da alteração de valores. 'transition: all 0.4s ease-in-out' suaviza qualquer movimento de translação.",
    selector: "#herói-ladra",
    properties: ["transition"],
    defaultCode: "transition: ",
    solution: "transition: all 0.4s ease-in-out;",
    hint: "Use 'transition: all 0.4s ease-in-out;' no editor para suavizar a animação de ataque corporal.",
    targets: [{ id: "t-smooth", name: "Guarda Desatento", type: "goblin", hp: 100, x: 50, y: 50 }],
    heroes: [{ id: "rogue-1", name: "Eldrin", type: "rogue", hp: 90, mp: 40 }],
    arenaStyle: { display: "flex", justifyContent: "center", alignItems: "center" }
  },
  {
    id: 30,
    title: "A Tempestade Arcana (O Chefe Final)",
    category: "Alquimia Visual",
    story: "Chegamos ao Rei Demônio! Ele é imune a ataques comuns. Maga, ative o feitiço orbital supremo de rotação infinita usando a grande coreografia de animação circular '@keyframes'. Derrote-o!",
    speaker: "Valaria (Maga)",
    speakerAvatar: "mage",
    tutorial: "Para animações contínuas complexas, use a propriedade 'animation' acoplada a um bloco '@keyframes'. A chave 'spin 2s linear infinite' realiza uma órbita mágica perpétua.",
    selector: "#herói-maga",
    properties: ["animation"],
    defaultCode: "animation: ",
    solution: "animation: spin 2s linear infinite;",
    hint: "Insira 'animation: spin 2s linear infinite;' no CSS da Maga. A regra '@keyframes spin' já está previamente invocada nos bastidores da arena mística!",
    targets: [{ id: "boss-lord", name: "Rei Demônio", type: "boss", hp: 500, x: 50, y: 50 }],
    heroes: [{ id: "mage-1", name: "Valaria", type: "mage", hp: 80, mp: 100, style: "transform-origin: center center;" }],
    arenaStyle: { display: "flex", justifyContent: "center", alignItems: "center" }
  }
];

import type { CardAnatomyData } from '../../types'

export const CARD_ANATOMY_DATA: CardAnatomyData = {
  cardImage: 'assets/base/card-lady-jessica.webp',
  cardName: 'Lady Jéssica',
  cardSummary:
    'Toda carta do seu baralho é dividida em duas metades: a Caixa do Agente (cinza) e a Caixa de Revelar (azul escura). Em cada rodada, uma carta só ativa UMA dessas caixas — nunca as duas.',
  hotspots: [
    {
      letter: 'A',
      titlePt: 'Nome da Carta',
      titleEn: 'Card Name',
      description:
        'Identifica a carta. Algumas cartas únicas podem ser citadas por habilidades ou regras específicas.',
      xPct: 36,
      yPct: 7,
      phaseRelevance: 'both',
    },
    {
      letter: 'B',
      titlePt: 'Facção da Carta',
      titleEn: 'Faction Affiliation',
      description:
        'Indica a qual Facção a carta pertence (aqui, Bene Gesserit). Nem todas as cartas pertencem a uma Facção, mas isso ativa combos como Laço Fremen ou habilidades que contam cartas de Facção em jogo.',
      xPct: 30,
      yPct: 14,
      phaseRelevance: 'both',
    },
    {
      letter: 'C',
      titlePt: 'Ícones de Agente',
      titleEn: 'Agent Icons',
      description:
        'Mostra para quais tipos de espaço no tabuleiro esta carta pode enviar 1 Agente (Lady Jéssica acessa Bene Gesserit, Landsraad, Cidade ou Comércio de Especiaria). Cartas sem ícones de Agente só servem no Turno de Revelar.',
      xPct: 11,
      yPct: 50,
      phaseRelevance: 'agent',
    },
    {
      letter: 'D',
      titlePt: 'Caixa do Agente',
      titleEn: 'Agent Box',
      description:
        'Ativada SOMENTE quando você joga a carta para enviar um Agente no Turno do Agente (Lady Jéssica faz você comprar 2 cartas). Você resolve a Caixa do Agente e o espaço do tabuleiro na ordem que preferir.',
      xPct: 50,
      yPct: 75,
      phaseRelevance: 'agent',
    },
    {
      letter: 'E',
      titlePt: 'Caixa de Revelar',
      titleEn: 'Reveal Box',
      description:
        'Ativada SOMENTE se esta carta continuar na sua mão até o Turno de Revelar (Lady Jéssica entrega 3 de Persuasão e 1 Espada). Ignorada se você a usou para enviar um Agente!',
      xPct: 50,
      yPct: 90,
      phaseRelevance: 'reveal',
    },
    {
      letter: 'F',
      titlePt: 'Custo em Persuasão',
      titleEn: 'Persuasion Cost',
      description:
        'Quanto de Persuasão você precisa gastar no seu Turno de Revelar para adquirir esta carta da Linha Imperial ou da Reserva (Lady Jéssica custa 7 de Persuasão).',
      xPct: 89,
      yPct: 10,
      phaseRelevance: 'acquire',
    },
    {
      letter: 'G',
      titlePt: 'Efeito ao Adquirir',
      titleEn: 'Acquire Effect',
      description:
        'Bônus disparado UMA única vez no momento em que você compra a carta (não quando a joga da mão). Nem toda carta possui esse ícone — Lady Jéssica concede +1 de Influência com qualquer Facção ao ser adquirida.',
      xPct: 89,
      yPct: 27,
      phaseRelevance: 'acquire',
    },
  ],
  agentModeSummary: {
    title: 'Se você jogar Lady Jéssica no Turno do Agente',
    activeBox: 'Ativa: Ícones de Agente (C) + Caixa do Agente (D: comprar 2 cartas) + efeitos do espaço escolhido.',
    ignoredBox: 'Ignorada: Caixa de Revelar (E — você NÃO ganha os 3 de Persuasão nem a 1 Espada).',
    bulletPoints: [
      'Escolha 1 espaço desocupado cujo ícone do canto superior esquerdo combine com um dos ícones em C.',
      'Você só envia 1 Agente por carta jogada, mesmo que ela mostre vários ícones.',
      'Pague eventuais custos/requisitos do espaço imediatamente antes de resolver qualquer efeito.',
    ],
  },
  revealModeSummary: {
    title: 'Se você guardar Lady Jéssica para o Turno de Revelar',
    activeBox: 'Ativa: Caixa de Revelar (E: +3 Persuasão e +1 Espada para o Combate).',
    ignoredBox: 'Ignorada: Ícones de Agente (C) e Caixa do Agente (D — você NÃO envia Agente nem compra 2 cartas).',
    bulletPoints: [
      'No Turno de Revelar, todas as cartas que sobraram na sua mão são mostradas de uma vez.',
      'Some toda a Persuasão revelada (mais bônus como Alto Conselho ou Salão da Oratória) para comprar cartas da Linha Imperial ou da Reserva.',
      'Persuasão não utilizada evapora no fim do turno: não pode ser guardada para a próxima rodada.',
    ],
  },
  deckBuildingRules: [
    {
      title: 'Cartas compradas vão para a Pilha de Descarte',
      body: 'Você não usa uma carta recém-adquirida imediatamente (salvo efeitos específicos). Ela entra na sua Pilha de Descarte e só volta à mão depois que seu baralho acabar e o descarte for reembaralhado.',
    },
    {
      title: 'Reembaralhar só quando o baralho esvazia',
      body: 'Sempre que precisar comprar uma carta e o baralho estiver vazio, o jogo reembaralha sua Pilha de Descarte para criar um novo baralho e continua comprando o que falta.',
    },
    {
      title: 'A Linha Imperial se repõe na hora',
      body: 'Sempre há 5 cartas disponíveis na Linha Imperial. Assim que você compra uma, outra entra imediatamente no lugar — e se ainda tiver Persuasão sobrando, você pode comprar a nova carta no mesmo turno.',
    },
    {
      title: 'Excluir (Trash) deixa seu baralho mais forte',
      body: 'Excluir remove permanentemente cartas fracas do início (como Adaga ou Duna, o Planeta Deserto) devolvendo-as à caixa (ou à pilha da Reserva, se for carta da Reserva). Com menos cartas fracas, você compra suas cartas fortes com muito mais frequência.',
    },
  ],
}

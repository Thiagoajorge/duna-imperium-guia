import type { IntrigueTypeInfo, LeaderNote, StrategyTip } from '../../types'

export const INTRIGUE_TYPES: readonly IntrigueTypeInfo[] = [
  {
    id: 'trama',
    namePt: 'Trama',
    nameEn: 'Plot',
    whenToPlay: 'Em qualquer momento durante seu próprio Turno do Agente ou Turno de Revelar.',
    exampleCard: 'Contratação Calculada (Calculated Hire)',
    exampleSummary:
      'Pague 1 Especiaria para pegar o Mentat de seu espaço inicial no Landsraad. Se uma carta de Trama só valer no próximo Turno de Revelar (como Carisma ou Missão de Recrutamento), ela fica virada para cima na sua frente até lá.',
  },
  {
    id: 'combate',
    namePt: 'Combate',
    nameEn: 'Combat',
    whenToPlay:
      'Exclusivamente na Fase 3 (Combate) — e somente se você tiver ao menos 1 tropa no Conflito. Cartas "quando você vence um Conflito" são jogadas logo após a vitória (nunca em empate pelo 1º).',
    exampleCard: 'Emboscada (Ambush)',
    exampleSummary:
      'Soma +4 de força imediatamente na Trilha de Combate — virada clássica capaz de roubar um Conflito que parecia perdido.',
  },
  {
    id: 'fim-de-jogo',
    namePt: 'Fim de Jogo',
    nameEn: 'Endgame',
    whenToPlay: 'Apenas na Fase 5, depois que o Fim de Jogo tiver sido ativado (10 PV ou fim do Baralho de Conflito).',
    exampleCard: 'Monopolize o Mercado (Corner the Market)',
    exampleSummary:
      'Concede 1 PV se você tiver ao menos duas cartas A Especiaria Deve Fluir e +1 PV extra se tiver estritamente mais cópias do que cada oponente.',
  },
]

export const LEADERS_DATA = {
  anatomyImage: 'assets/base/leader-duque-leto.webp',
  anatomyExplanation:
    'Cada Líder possui duas habilidades exclusivas: a habilidade da ESQUERDA funciona de forma contínua ou nas condições descritas durante a partida; a habilidade da DIREITA (com o ícone do Anel do Sinete) dispara sempre que você joga a carta Anel do Sinete em um Turno do Agente. Os 1 a 3 hexágonos ao lado do nome indicam a complexidade estratégica.',
  recommendedBeginners: [
    {
      id: 'leader-paul-atreides',
      namePt: 'Paul Atreides',
      nameEn: 'Paul Atreides',
      complexityIcons: 1,
      recommendedForFirstGame: true,
      note: 'Habilidade — Presciência (Prescience): você pode olhar a carta do topo do seu baralho a qualquer momento (exceto se o baralho estiver vazio). Anel do Sinete — Disciplina (Discipline): compre 1 carta do seu baralho.',
      sourceId: 'base',
    },
    {
      id: 'leader-glossu-rabban',
      namePt: 'Glossu “A Fera” Rabban',
      nameEn: 'Glossu "The Beast" Rabban',
      complexityIcons: 1,
      recommendedForFirstGame: true,
      note: 'Habilidade — Feudo em Arrakis (Arrakis Fiefdom): começa a partida com recursos extras (+1 Especiaria e +1 Solari). Anel do Sinete — Brutalidade (Brutality): recruta 1 Tropa — ou 2 Tropas se você possuir ao menos uma Aliança de Facção.',
      sourceId: 'base',
    },
    {
      id: 'leader-memnon-thorvald',
      namePt: 'Conde Memnon Thorvald',
      nameEn: 'Earl Memnon Thorvald',
      complexityIcons: 1,
      recommendedForFirstGame: true,
      note: 'Habilidade — Conexões (Connections): quando conquistar seu assento no Alto Conselho, ganhe +1 de Influência com qualquer Facção. Anel do Sinete — Reserva de Especiaria (Spice Hoard): ganhe +1 Especiaria.',
      sourceId: 'base',
    },
    {
      id: 'leader-ilban-richese',
      namePt: 'Conde Ilban Richese',
      nameEn: 'Count Ilban Richese',
      complexityIcons: 1,
      recommendedForFirstGame: true,
      note: 'Habilidade — Negociador Implacável (Ruthless Negotiator): sempre que pagar Solari pelo custo impresso de um espaço do tabuleiro (não em habilidades de cartas), compre 1 carta. Anel do Sinete — Manufatura (Manufacturing): ganhe +1 Solari.',
      sourceId: 'base',
    },
  ] satisfies readonly LeaderNote[],
  officialNotes: [
    {
      id: 'leader-duque-leto',
      namePt: 'Duque Leto Atreides',
      nameEn: 'Duke Leto Atreides',
      complexityIcons: 2,
      recommendedForFirstGame: false,
      note: 'Exemplo ilustrado no manual (2 ícones): Popularidade no Landsraad reduz em 1 Solari o custo de enviar Agente ao Landsraad; no Anel do Sinete (Diplomacia Prudente), paga 1 Especiaria para ganhar 1 de Influência com uma Facção na qual um oponente esteja à frente.',
      sourceId: 'base',
    },
    {
      id: 'leader-ariana-thorvald',
      namePt: 'Condessa Ariana Thorvald',
      nameEn: 'Countess Ariana Thorvald',
      complexityIcons: 2,
      recommendedForFirstGame: false,
      note: 'Nota do FAQ: a habilidade "Viciada em Especiaria" (Spice Addict) não é opcional e afeta apenas a Especiaria colhida ao enviar um Agente para um dos três espaços Fabricantes (A Grande Chã, Bacia Hagga e Bacia Imperial).',
      sourceId: 'base',
    },
    {
      id: 'leader-helena-richese',
      namePt: 'Helena Richese',
      nameEn: 'Helena Richese',
      complexityIcons: 2,
      recommendedForFirstGame: false,
      note: 'Nota do FAQ: oponentes não podem adquirir a carta reservada pela habilidade "Manipular" (Manipulate). Você pode comprá-la por outros meios sem o desconto dela; se não a adquirir até o fim do seu próximo Turno de Revelar, remova-a do jogo.',
      sourceId: 'base',
    },
    {
      id: 'leader-barao-harkonnen',
      namePt: 'Barão Vladimir Harkonnen',
      nameEn: 'Baron Vladimir Harkonnen',
      complexityIcons: 3,
      recommendedForFirstGame: false,
      note: 'Nota do manual e FAQ (3 ícones): para "Golpe de Mestre" (Masterstroke), escolha em segredo 2 das 4 Facções logo após terminar a preparação e antes da 1ª rodada. Você só pode revelar e coletar a Influência uma vez por partida.',
      sourceId: 'base',
    },
  ] satisfies readonly LeaderNote[],
}

export const STRATEGY_TIPS: readonly StrategyTip[] = [
  {
    id: 'tip-water',
    title: 'Água abre o deserto',
    body: 'Água é rara em Duna e vital para colher grandes volumes de Especiaria. Procure os Fremen (Trajestiladores ou Sietch Tabr) cedo se estiver sem Água.',
    sourceId: 'base',
  },
  {
    id: 'tip-spice-economy',
    title: 'Converta Especiaria em poder',
    body: 'Especiaria sobrando vira Solari rápido na CHOAM (Vender Mélange) ou com o Imperador (Conspirar). Já em grandes quantidades (6), o Paquete da Guilda Espacial despeja 5 tropas direto no Combate.',
    sourceId: 'base',
  },
  {
    id: 'tip-landsraad',
    title: 'Solari move o Landsraad',
    body: 'Não chegue de mãos vazias ao Conselho do Landsraad: Solari compra o 3º Agente no Espadachim (8), +2 Persuasão permanentes no Alto Conselho (5), tropas (4) ou o Mentat (2).',
    sourceId: 'base',
  },
  {
    id: 'tip-agent-icons',
    title: 'Compre cartas olhando os ícones de Agente',
    body: 'Ao montar seu baralho, parte do valor da carta está nos ícones de Agente que ela oferece. Cuidado para não ficar preso sem acesso a Facções ou espaços críticos.',
    sourceId: 'base',
  },
  {
    id: 'tip-free-faction-spaces',
    title: 'Use os espaços gratuitos das Facções',
    body: 'Toda Facção tem um espaço pago e um gratuito. Mesmo sem recursos, o espaço gratuito ainda faz você subir na Trilha de Influência rumo aos 2 PV e à Aliança.',
    sourceId: 'base',
  },
  {
    id: 'tip-combat-timing',
    title: 'Espere antes de comprometer tropas',
    body: 'Em Conflitos, posicionamento é tudo: quanto mais tarde na rodada você enviar tropas, mais informação terá sobre os adversários — e às vezes uma vitória barata vale mais que uma cara.',
    sourceId: 'base',
  },
  {
    id: 'tip-alliances-bg',
    title: 'Vigie Alianças e enxugue seu baralho',
    body: 'Alianças mudam 2 pontos de diferença no placar quando roubadas (-1 para quem perde, +1 para quem toma). Já a Bene Gesserit entrega Cartas de Intriga e permite Excluir cartas fracas para comprar suas melhores cartas com frequência.',
    sourceId: 'base',
  },
]

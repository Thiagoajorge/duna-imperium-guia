import type { SimulatedRoundStep } from '../../types'

export const SIMULATED_ROUND_STEPS: readonly SimulatedRoundStep[] = [
  {
    id: 'passo-1-conflito-e-mao',
    stepNumber: 1,
    phaseNumber: 1,
    phaseLabel: 'Fase 1 · Começo da Rodada',
    title: 'Novo Conflito revelado e compra de 5 cartas',
    actor: 'Mesa (3 jogadores)',
    narrative:
      'Começa uma nova rodada com João (Primeiro Jogador), Abgail e Denis. A Carta de Conflito revelada é “Arrakina Sitiada”: o 1º lugar leva 1 Ponto de Vitória + o Controle de Arrakina; o 2º lugar ganha 4 Solari. Como há apenas 3 jogadores, a 3ª recompensa (2 Solari) não entra em jogo. Todos compram 5 cartas do próprio baralho.',
    ruleSpotlight:
      'Note que João já controla Cartago de uma rodada anterior (seu marcador de Controle está na bandeira abaixo de Cartago).',
    image: 'assets/base/conflict-arrakina-sitiada.webp',
    imageAlt: 'Carta de Conflito Arrakina Sitiada mostrando 1º, 2º e 3º prêmios',
    tableSnapshot: {
      conflictTitle: 'Arrakina Sitiada (1º: 1 PV + Controle Arrakina · 2º: 4 Solari)',
      firstPlayer: 'João',
      makerBonus: { grandeCha: 1, baciaHagga: 0, baciaImperial: 0 },
      players: [
        { name: 'João', garrison: 3, conflictTroops: 0, combatStrength: 0, vp: 2, solari: 2, spice: 1, water: 1, highlight: 'Primeiro Jogador · Controla Cartago' },
        { name: 'Abgail', garrison: 1, conflictTroops: 0, combatStrength: 0, vp: 2, solari: 3, spice: 1, water: 1 },
        { name: 'Denis', garrison: 1, conflictTroops: 0, combatStrength: 0, vp: 2, solari: 5, spice: 0, water: 1 },
      ],
    },
    consultLink: { module: 'fases', label: 'Ver regras da Fase 1' },
  },
  {
    id: 'passo-2-joao-bacia-imperial',
    stepNumber: 2,
    phaseNumber: 2,
    phaseLabel: 'Fase 2 · Turno do Agente',
    title: 'João vai à Bacia Imperial e entra no Conflito',
    actor: 'João',
    narrative:
      'João joga “Duna, o Planeta Deserto” (que tem o ícone amarelo de Comércio de Especiaria) para enviar seu Agente à Bacia Imperial. Ele coleta 1 Especiaria. A carta dele não tem efeito na Caixa do Agente — e a Caixa de Revelar (1 Persuasão) é IGNORADA porque a carta foi usada no Turno do Agente.',
    ruleSpotlight:
      'A Bacia Imperial é um Espaço de Combate (tem deserto e espadas cruzadas). João tem 3 tropas na guarnição e decide entrar forte na disputa.',
    image: 'assets/base/card-duna-planeta-deserto.webp',
    imageAlt: 'Carta Duna, o Planeta Deserto',
    tableSnapshot: {
      conflictTitle: 'Arrakina Sitiada',
      firstPlayer: 'João',
      makerBonus: { grandeCha: 1, baciaHagga: 0, baciaImperial: 0 },
      players: [
        { name: 'João', garrison: 1, conflictTroops: 2, combatStrength: 4, vp: 2, solari: 2, spice: 2, water: 1, highlight: 'Enviou 2 tropas da guarnição' },
        { name: 'Abgail', garrison: 1, conflictTroops: 0, combatStrength: 0, vp: 2, solari: 3, spice: 1, water: 1 },
        { name: 'Denis', garrison: 1, conflictTroops: 0, combatStrength: 0, vp: 2, solari: 5, spice: 0, water: 1 },
      ],
    },
    challenge: {
      question:
        'João tinha 3 tropas na guarnição e não recrutou nenhuma neste turno. Quantas tropas ele pode enviar ao Conflito na Bacia Imperial?',
      options: [
        {
          id: 'opt-2',
          label: 'No máximo 2 tropas da guarnição',
          isCorrect: true,
          feedback:
            'Exato! Em um Espaço de Combate você pode enviar tropas recrutadas naquele turno + no máximo 2 tropas adicionais da sua guarnição. A 3ª tropa fica na guarnição.',
        },
        {
          id: 'opt-3',
          label: 'Todas as 3 tropas da guarnição',
          isCorrect: false,
          feedback:
            'Quase! O limite vindo da guarnição em cada ida a um Espaço de Combate é de até 2 tropas — para enviar mais de 2 no mesmo turno, as extras precisam ter sido recrutadas naquele turno.',
        },
        {
          id: 'opt-0',
          label: 'Nenhuma, porque Bacia Imperial não recruta tropas',
          isCorrect: false,
          feedback:
            'Mesmo sem recrutar tropas, qualquer Espaço de Combate (com espadas cruzadas) libera o envio de até 2 tropas da sua guarnição.',
        },
      ],
    },
    consultLink: { module: 'tabuleiro', label: 'Explorar espaços de Combate' },
  },
  {
    id: 'passo-3-abgail-cartago',
    stepNumber: 3,
    phaseNumber: 2,
    phaseLabel: 'Fase 2 · Turno do Agente',
    title: 'Abgail vai a Cartago, ativa Controle e paga seta de Duncan Idaho',
    actor: 'Abgail',
    narrative:
      'Abgail joga “Duncan Idaho” (ícone azul de Cidade) para enviar um Agente a Cartago. Como João controla Cartago, João recebe automaticamente +1 Solari do banco! Do espaço Cartago, Abgail recruta 1 tropa e compra 1 Carta de Intriga. Na Caixa do Agente de Duncan Idaho, ela decide pagar 1 Água (seta →) para recrutar outra tropa e comprar 1 carta.',
    ruleSpotlight:
      'Cartago é Espaço de Combate: Abgail envia as 2 tropas recém-recrutadas + a 1 tropa que já tinha na guarnição = 3 tropas no Conflito (força base 6)!',
    image: 'assets/base/card-duncan-idaho.webp',
    imageAlt: 'Carta Duncan Idaho',
    tableSnapshot: {
      conflictTitle: 'Arrakina Sitiada',
      firstPlayer: 'João',
      makerBonus: { grandeCha: 1, baciaHagga: 0, baciaImperial: 0 },
      players: [
        { name: 'João', garrison: 1, conflictTroops: 2, combatStrength: 4, vp: 2, solari: 3, spice: 2, water: 1, highlight: '+1 Solari pelo Controle de Cartago' },
        { name: 'Abgail', garrison: 0, conflictTroops: 3, combatStrength: 6, vp: 2, solari: 3, spice: 1, water: 0, highlight: '2 recrutadas + 1 guarnição = 3 no Conflito' },
        { name: 'Denis', garrison: 1, conflictTroops: 0, combatStrength: 0, vp: 2, solari: 5, spice: 0, water: 1 },
      ],
    },
    consultLink: { module: 'cartas', label: 'Ver como funciona a Caixa do Agente' },
  },
  {
    id: 'passo-4-denis-convocar-tropas',
    stepNumber: 4,
    phaseNumber: 2,
    phaseLabel: 'Fase 2 · Turno do Agente',
    title: 'Denis recruta 4 tropas em Convocar Tropas (Landsraad)',
    actor: 'Denis',
    narrative:
      'Denis prefere se preparar para uma rodada futura. Ele joga “Iniciada Bene Gesserit” (ícone verde do Landsraad) para ir a Convocar Tropas, pagando o custo imediato de 4 Solari. A carta faz Denis comprar 1 carta do baralho, e o espaço recruta 4 tropas do estoque.',
    ruleSpotlight:
      'Atenção máxima ao desenho do espaço: Convocar Tropas fica no Landsraad e NÃO tem a ilustração de deserto com espadas cruzadas.',
    image: 'assets/base/card-iniciada-bene-gesserit.webp',
    imageAlt: 'Carta Iniciada Bene Gesserit',
    tableSnapshot: {
      conflictTitle: 'Arrakina Sitiada',
      firstPlayer: 'João',
      makerBonus: { grandeCha: 1, baciaHagga: 0, baciaImperial: 0 },
      players: [
        { name: 'João', garrison: 1, conflictTroops: 2, combatStrength: 4, vp: 2, solari: 3, spice: 2, water: 1 },
        { name: 'Abgail', garrison: 0, conflictTroops: 3, combatStrength: 6, vp: 2, solari: 3, spice: 1, water: 0 },
        { name: 'Denis', garrison: 5, conflictTroops: 0, combatStrength: 0, vp: 2, solari: 1, spice: 0, water: 1, highlight: '4 tropas foram para a guarnição' },
      ],
    },
    challenge: {
      question:
        'Para onde vão as 4 tropas que Denis acabou de recrutar no espaço Convocar Tropas?',
      options: [
        {
          id: 'opt-guarnicao',
          label: 'Todas as 4 vão para a guarnição (nenhuma pode ir ao Conflito agora)',
          isCorrect: true,
          feedback:
            'Perfeito! Como Convocar Tropas não é um Espaço de Combate, Denis não pode enviar nenhuma tropa ao Conflito neste turno — todas reforçam sua guarnição.',
        },
        {
          id: 'opt-conflito',
          label: 'Todas as 4 podem ir direto para o Conflito',
          isCorrect: false,
          feedback:
            'Pegadinha clássica de iniciante! Recrutar tropas sempre coloca na guarnição; só dá para mandar ao Conflito quando seu Agente vai a um Espaço de Combate.',
        },
      ],
    },
    consultLink: { module: 'tabuleiro', label: 'Conferir espaço Convocar Tropas' },
  },
  {
    id: 'passo-5-joao-revelar-persuasao',
    stepNumber: 5,
    phaseNumber: 2,
    phaseLabel: 'Fase 2 · Turno de Revelar',
    title: 'João faz seu Turno de Revelar e compra na Linha Imperial',
    actor: 'João',
    narrative:
      'Sem mais Agentes disponíveis (após seu segundo turno de Agente), João entra no Turno de Revelar e mostra as 3 cartas restantes na mão: Espião Imperial (1 Persuasão + 1 Espada), Tóptero do Contrabandista (1 Persuasão + 1 Especiaria) e Stilgar (2 Persuasão + 3 Espadas). Total: +1 Especiaria e 4 de Persuasão!',
    ruleSpotlight:
      'João gasta 3 de Persuasão para adquirir “Viagem Espacial” da Linha Imperial (que é reposta na hora com outra carta do Baralho Imperial). Ele fica com 1 de Persuasão sobrando, mas nada custa 1.',
    image: 'assets/base/card-reveal-trio.webp',
    imageAlt: 'Cartas reveladas por João: Espião Imperial, Tóptero do Contrabandista e Stilgar',
    tableSnapshot: {
      conflictTitle: 'Arrakina Sitiada',
      firstPlayer: 'João',
      makerBonus: { grandeCha: 1, baciaHagga: 0, baciaImperial: 0 },
      players: [
        { name: 'João', garrison: 1, conflictTroops: 2, combatStrength: 4, vp: 2, solari: 3, spice: 3, water: 1, highlight: '4 Persuasão → comprou Viagem Espacial (3)' },
        { name: 'Abgail', garrison: 0, conflictTroops: 3, combatStrength: 6, vp: 2, solari: 3, spice: 1, water: 0 },
        { name: 'Denis', garrison: 5, conflictTroops: 0, combatStrength: 0, vp: 2, solari: 1, spice: 0, water: 1 },
      ],
    },
    challenge: {
      question:
        'O que acontece com a carta “Viagem Espacial” comprada e com o 1 ponto de Persuasão que sobrou?',
      options: [
        {
          id: 'opt-descarte-perde',
          label: 'A carta vai para a Pilha de Descarte e o 1 de Persuasão é perdido',
          isCorrect: true,
          feedback:
            'Correto! Cartas adquiridas vão para a Pilha de Descarte (só voltam ao baralho quando ele acabar e for reembaralhado), e toda Persuasão não gasta evapora no fim do turno.',
        },
        {
          id: 'opt-mao-guarda',
          label: 'A carta entra na mão e o 1 de Persuasão fica guardado para a próxima rodada',
          isCorrect: false,
          feedback:
            'Não — em Duna: Imperium, Persuasão nunca acumula entre rodadas e cartas compradas vão para a Pilha de Descarte (salvo efeitos específicos).',
        },
      ],
    },
    consultLink: { module: 'cartas', label: 'Rever Persuasão e construção de baralho' },
  },
  {
    id: 'passo-6-joao-forca-limpar',
    stepNumber: 6,
    phaseNumber: 2,
    phaseLabel: 'Fase 2 · Turno de Revelar',
    title: 'João calcula sua Força (8) e limpa suas cartas',
    actor: 'João (e encerramento da Fase 2)',
    narrative:
      'João tem 2 tropas no Conflito (2 × 2 = 4 de força) somadas às 4 espadas reveladas nesta mão (1 do Espião Imperial + 3 de Stilgar) = 8 de força total! Ele move seu marcador para o 8 na Trilha de Combate e recolhe TODAS as cartas da sua frente (Agente + Revelar) para a Pilha de Descarte.',
    ruleSpotlight:
      'Em seguida, Abgail e Denis também concluem seus Turnos de Revelar: Abgail entra no Combate com 6 de força (3 tropas × 2) e Denis fica com 0 de força (0 tropas). Todos revelaram → hora da Fase 3!',
    tableSnapshot: {
      conflictTitle: 'Arrakina Sitiada',
      firstPlayer: 'João',
      makerBonus: { grandeCha: 1, baciaHagga: 0, baciaImperial: 0 },
      players: [
        { name: 'João', garrison: 1, conflictTroops: 2, combatStrength: 8, vp: 2, solari: 3, spice: 3, water: 1, highlight: '2 tropas (4) + 4 espadas = 8 de força' },
        { name: 'Abgail', garrison: 0, conflictTroops: 3, combatStrength: 6, vp: 2, solari: 3, spice: 1, water: 0, highlight: '3 tropas (6) = 6 de força' },
        { name: 'Denis', garrison: 5, conflictTroops: 0, combatStrength: 0, vp: 2, solari: 1, spice: 0, water: 1, highlight: '0 tropas = 0 de força' },
      ],
    },
    consultLink: { module: 'fases', label: 'Testar o Simulador de Combate' },
  },
  {
    id: 'passo-7-combate-intriga',
    stepNumber: 7,
    phaseNumber: 3,
    phaseLabel: 'Fase 3 · Combate (Intriga)',
    title: 'A virada: Abgail joga Emboscada (+4 de força!)',
    actor: 'João → Abgail',
    narrative:
      'Na Fase de Combate, João (Primeiro Jogador) está na frente com 8 contra 6 de Abgail, então decide PASSAR a chance de jogar Intriga. Na vez de Abgail, ela revela a Carta de Intriga de Combate “Emboscada” (+4 de força), saltando de 6 para 10! Denis tem 0 tropas e não participa desta fase.',
    ruleSpotlight:
      'Mesmo já tendo passado antes, a vez volta para João! O Combate só termina quando todos os participantes passarem consecutivamente.',
    image: 'assets/base/intrigue-emboscada.webp',
    imageAlt: 'Carta de Intriga de Combate Emboscada concedendo 4 espadas',
    tableSnapshot: {
      conflictTitle: 'Arrakina Sitiada',
      firstPlayer: 'João',
      makerBonus: { grandeCha: 1, baciaHagga: 0, baciaImperial: 0 },
      players: [
        { name: 'João', garrison: 1, conflictTroops: 2, combatStrength: 8, vp: 2, solari: 3, spice: 3, water: 1, highlight: 'Pode responder mesmo após ter passado' },
        { name: 'Abgail', garrison: 0, conflictTroops: 3, combatStrength: 10, vp: 2, solari: 3, spice: 1, water: 0, highlight: 'Jogou Emboscada (+4 → 10)!' },
        { name: 'Denis', garrison: 5, conflictTroops: 0, combatStrength: 0, vp: 2, solari: 1, spice: 0, water: 1, highlight: 'Fora do Combate (0 tropas)' },
      ],
    },
    challenge: {
      question:
        'João passou na primeira oportunidade de jogar Intriga. Agora que Abgail jogou Emboscada, João ainda pode jogar uma Carta de Intriga de Combate?',
      options: [
        {
          id: 'opt-sim',
          label: 'Sim! Passar uma vez não o elimina da rodada de Intrigas',
          isCorrect: true,
          feedback:
            'Exato! Você pode reagir normalmente. Como João olha suas cartas e não tem nenhuma Intriga de Combate, ele passa de novo; Abgail também passa e o Combate se encerra.',
        },
        {
          id: 'opt-nao',
          label: 'Não, quem passa na Fase de Combate não pode mais jogar cartas',
          isCorrect: false,
          feedback:
            'Erro comum! Passar só encerra o Combate quando TODOS os jogadores envolvidos passam consecutivamente sem ninguém jogar nada no meio.',
        },
      ],
    },
    consultLink: { module: 'intriga-lideres', label: 'Entender os 3 tipos de Intriga' },
  },
  {
    id: 'passo-8-resolucao-combate',
    stepNumber: 8,
    phaseNumber: 3,
    phaseLabel: 'Fase 3 · Resolução do Combate',
    title: 'Abgail vence Arrakina Sitiada e as tropas deixam o campo',
    actor: 'Mesa',
    narrative:
      'Com 10 de força, Abgail vence o Conflito! Ela ganha +1 Ponto de Vitória (indo para 3 PV) e coloca seu Marcador de Controle na bandeira de Arrakina. Com 8 de força, João leva a 2ª recompensa (+4 Solari). Denis tem 0 de força e não recebe nada (e em 3 jogadores não há 3º prêmio).',
    ruleSpotlight:
      'Os marcadores da Trilha de Combate voltam todos a 0, e TODAS as tropas no Conflito são removidas do campo de batalha.',
    tableSnapshot: {
      conflictTitle: 'Arrakina Sitiada (Concluído!)',
      firstPlayer: 'João',
      makerBonus: { grandeCha: 1, baciaHagga: 0, baciaImperial: 0 },
      players: [
        { name: 'João', garrison: 1, conflictTroops: 0, combatStrength: 0, vp: 2, solari: 7, spice: 3, water: 1, highlight: '2º lugar: +4 Solari' },
        { name: 'Abgail', garrison: 0, conflictTroops: 0, combatStrength: 0, vp: 3, solari: 3, spice: 1, water: 0, highlight: '1º lugar: +1 PV e Controle de Arrakina!' },
        { name: 'Denis', garrison: 5, conflictTroops: 0, combatStrength: 0, vp: 2, solari: 1, spice: 0, water: 1, highlight: 'Guarnição intacta (5 tropas) p/ próxima rodada' },
      ],
    },
    challenge: {
      question:
        'Depois que as recompensas são entregues, para onde vão as tropas que lutaram na área de Conflito?',
      options: [
        {
          id: 'opt-estoque',
          label: 'De volta ao ESTOQUE pessoal (precisarão ser recrutadas de novo)',
          isCorrect: true,
          feedback:
            'Isso mesmo! Tropas usadas no Conflito voltam ao estoque — nunca à guarnição. É por isso que Denis guardou 5 tropas na guarnição para atacar na rodada seguinte!',
        },
        {
          id: 'opt-guarnicao-volta',
          label: 'De volta à guarnição de cada jogador',
          isCorrect: false,
          feedback:
            'Não! Elas voltam ao estoque (perdidas do tabuleiro). Só cartas com o termo "Recuar" devolvem tropas do Conflito à guarnição antes do fim.',
        },
      ],
    },
    consultLink: { module: 'fases', label: 'Ver regras de Combate e Empates' },
  },
  {
    id: 'passo-9-fabricantes',
    stepNumber: 9,
    phaseNumber: 4,
    phaseLabel: 'Fase 4 · Fabricantes',
    title: 'A Especiaria acumula nos espaços vazios do deserto',
    actor: 'Deserto de Arrakis',
    narrative:
      'Hora de checar os 3 espaços com ícone de Fabricante: Bacia Imperial tinha o Agente do João, então NÃO ganha bônus. Já A Grande Chã e a Bacia Hagga ficaram vazias nesta rodada — cada uma recebe +1 Especiaria bônus! A Grande Chã já tinha 1 de antes e agora acumula 2 Especiarias bônus.',
    ruleSpotlight:
      'Na próxima rodada, quem mandar um Agente para A Grande Chã vai levar as 3 Especiarias base + 2 acumuladas = 5 Especiarias de uma vez!',
    tableSnapshot: {
      conflictTitle: 'Próximo Conflito na Fase 1',
      firstPlayer: 'João',
      makerBonus: { grandeCha: 2, baciaHagga: 1, baciaImperial: 0 },
      players: [
        { name: 'João', garrison: 1, conflictTroops: 0, combatStrength: 0, vp: 2, solari: 7, spice: 3, water: 1 },
        { name: 'Abgail', garrison: 0, conflictTroops: 0, combatStrength: 0, vp: 3, solari: 3, spice: 1, water: 0 },
        { name: 'Denis', garrison: 5, conflictTroops: 0, combatStrength: 0, vp: 2, solari: 1, spice: 0, water: 1 },
      ],
    },
    consultLink: { module: 'tabuleiro', label: 'Ver os 3 espaços Fabricantes' },
  },
  {
    id: 'passo-10-chamar',
    stepNumber: 10,
    phaseNumber: 5,
    phaseLabel: 'Fase 5 · Chamar',
    title: 'Checagem de Fim de Jogo e passagem do Primeiro Jogador',
    actor: 'Fim da Rodada',
    narrative:
      'Ninguém atingiu 10 Pontos de Vitória e ainda restam cartas no Baralho de Conflito, portanto o jogo continua! O Mentat volta ao espaço dele no Landsraad, todos os jogadores devolvem seus Agentes aos Líderes e o marcador de Primeiro Jogador passa em sentido horário de João para Abgail.',
    ruleSpotlight:
      'Pronto! Você acabou de percorrer o ciclo completo de uma rodada de Duna: Imperium. Agora a próxima rodada recomeça pela Fase 1 — e Denis entra nela com 5 tropas prontas na guarnição!',
    tableSnapshot: {
      conflictTitle: 'Nova rodada pronta para iniciar',
      firstPlayer: 'Abgail (passou em sentido horário)',
      makerBonus: { grandeCha: 2, baciaHagga: 1, baciaImperial: 0 },
      players: [
        { name: 'João', garrison: 1, conflictTroops: 0, combatStrength: 0, vp: 2, solari: 7, spice: 3, water: 1 },
        { name: 'Abgail', garrison: 0, conflictTroops: 0, combatStrength: 0, vp: 3, solari: 3, spice: 1, water: 0, highlight: 'Nova Primeira Jogadora!' },
        { name: 'Denis', garrison: 5, conflictTroops: 0, combatStrength: 0, vp: 2, solari: 1, spice: 0, water: 1 },
      ],
    },
    consultLink: { module: 'glossario', label: 'Consultar Ícones e FAQ completo' },
  },
]

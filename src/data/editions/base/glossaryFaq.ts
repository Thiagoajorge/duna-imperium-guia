import type { GlossaryFaqItem } from '../../types'

export const GLOSSARY_FAQ_DATA: readonly GlossaryFaqItem[] = [
  // =========================================================================
  // ÍCONES DE AGENTE (7 Ícones do Tabuleiro & Cartas — Manual p. 9)
  // =========================================================================
  {
    id: 'icon-agente-imperador',
    category: 'icon',
    titlePt: 'Ícone de Agente: Imperador',
    titleEn: 'Emperor Agent Icon',
    aliasesPt: ['Casa Corrino', 'Conspirar', 'Riqueza'],
    iconImage: 'assets/base/icon-imperador.webp',
    summary:
      'Permite enviar 1 Agente a um dos dois espaços do Imperador (Conspirar ou Riqueza), concedendo +1 de Influência com o Imperador e muito Solari.',
    sourceId: 'base',
  },
  {
    id: 'icon-agente-guilda',
    category: 'icon',
    titlePt: 'Ícone de Agente: Guilda Espacial',
    titleEn: 'Spacing Guild Agent Icon',
    aliasesPt: ['Paquete', 'Dobra Espacial'],
    aliasesEn: ['Heighliner'],
    iconImage: 'assets/base/icon-guilda.webp',
    summary:
      'Permite enviar 1 Agente a um dos dois espaços da Guilda Espacial (Paquete ou Dobra Espacial), concedendo +1 de Influência com a Guilda Espacial.',
    sourceId: 'base',
  },
  {
    id: 'icon-agente-bene-gesserit',
    category: 'icon',
    titlePt: 'Ícone de Agente: Bene Gesserit',
    titleEn: 'Bene Gesserit Agent Icon',
    aliasesPt: ['Reprodução Seletiva', 'Segredos'],
    iconImage: 'assets/base/icon-bene-gesserit.webp',
    summary:
      'Permite enviar 1 Agente a um dos dois espaços da Irmandade Bene Gesserit (Reprodução Seletiva ou Segredos), concedendo +1 de Influência com a Bene Gesserit.',
    sourceId: 'base',
  },
  {
    id: 'icon-agente-fremen',
    category: 'icon',
    titlePt: 'Ícone de Agente: Fremen',
    titleEn: 'Fremen Agent Icon',
    aliasesPt: ['Guerreiros Resistentes', 'Trajestiladores'],
    aliasesEn: ['Hardy Warriors', 'Stillsuits'],
    iconImage: 'assets/base/icon-fremen.webp',
    summary:
      'Permite enviar 1 Agente a um dos dois espaços Fremen (Guerreiros Resistentes ou Trajestiladores — ambos Espaços de Combate), concedendo +1 de Influência com os Fremen.',
    sourceId: 'base',
  },
  {
    id: 'icon-agente-landsraad',
    category: 'icon',
    titlePt: 'Ícone de Agente: Landsraad',
    titleEn: 'Landsraad Agent Icon',
    aliasesPt: ['Alto Conselho', 'Espadachim', 'Mentat', 'Convocar Tropas', 'Salão da Oratória'],
    aliasesEn: ['High Council', 'Swordmaster', 'Rally Troops', 'Hall of Oratory'],
    iconImage: 'assets/base/icon-landsraad.webp',
    summary:
      'Pentágono verde que dá acesso aos 5 espaços do Conselho do Landsraad (Alto Conselho, Salão da Oratória, Mentat, Convocar Tropas e Espadachim).',
    sourceId: 'base',
  },
  {
    id: 'icon-agente-cidade',
    category: 'icon',
    titlePt: 'Ícone de Agente: Cidade',
    titleEn: 'City Agent Icon',
    aliasesPt: ['Arrakina', 'Cartago', 'Estação de Pesquisa', 'Sietch Tabr'],
    aliasesEn: ['Arrakeen', 'Carthag', 'Research Station'],
    iconImage: 'assets/base/icon-cidade.webp',
    summary:
      'Círculo azul que permite enviar 1 Agente às áreas habitadas de Duna (Arrakina, Cartago, Estação de Pesquisa e Sietch Tabr) — todas são Espaços de Combate.',
    sourceId: 'base',
  },
  {
    id: 'icon-agente-especiaria',
    category: 'icon',
    titlePt: 'Ícone de Agente: Comércio de Especiaria',
    titleEn: 'Spice Trade Agent Icon',
    aliasesPt: ['CHOAM', 'Deserto', 'A Grande Chã', 'Bacia Hagga', 'Bacia Imperial'],
    aliasesEn: ['The Great Flat', 'Hagga Basin', 'Imperial Basin', 'Sell Melange'],
    iconImage: 'assets/base/icon-especiaria.webp',
    summary:
      'Triângulo amarelo que acessa tanto os 2 espaços da CHOAM (Vender Mélange e Contrato Seguro) quanto os 3 espaços de mineração do deserto (A Grande Chã, Bacia Hagga e Bacia Imperial).',
    sourceId: 'base',
  },

  // =========================================================================
  // ÍCONES OFICIAIS DE CARTAS E TABULEIRO (Manual pp. 3, 10, 16)
  // =========================================================================
  {
    id: 'icon-adquirir',
    category: 'icon',
    titlePt: 'Efeito ao Adquirir',
    titleEn: 'Acquire Effect',
    iconImage: 'assets/base/sym-adquirir.webp',
    summary:
      'Caixa especial exibida logo abaixo do custo em Persuasão no canto superior direito da carta. Você recebe esse efeito UMA única vez no momento em que compra a carta (não quando a joga da mão).',
    sourceId: 'base',
  },
  {
    id: 'icon-dobra-espacial',
    category: 'icon',
    titlePt: 'Dobra Espacial',
    titleEn: 'Foldspace',
    iconImage: 'assets/base/sym-dobra-espacial.webp',
    summary:
      'Adquira 1 carta Dobra Espacial da Reserva para a sua Pilha de Descarte. Só pode ser adquirida por meio deste ícone (nunca com Persuasão).',
    sourceId: 'base',
  },
  {
    id: 'icon-agente',
    category: 'icon',
    titlePt: 'Agente (Espadachim)',
    titleEn: 'Agent / Swordmaster',
    iconImage: 'assets/base/sym-agente-espadachim.webp',
    summary:
      'No espaço Espadachim (8 Solari, uma vez por jogo), você desbloqueia permanentemente seu 3º Agente até o fim da partida.',
    sourceId: 'base',
  },
  {
    id: 'icon-alto-conselho',
    category: 'icon',
    titlePt: 'Assento no Alto Conselho (+2 Persuasão)',
    titleEn: 'High Council Seat',
    aliasesPt: ['Conselheiro'],
    iconImage: 'assets/base/sym-alto-conselho.webp',
    summary:
      'Ao pagar 5 Solari no espaço Alto Conselho (uma vez por jogo), você coloca seu marcador de Conselheiro em um assento e ganha +2 de Persuasão permanentes em todos os seus Turnos de Revelar.',
    sourceId: 'base',
  },
  {
    id: 'icon-alianca',
    category: 'icon',
    titlePt: 'Requisito de Aliança',
    titleEn: 'Alliance Requirement',
    aliasesPt: ['Marcador de Aliança'],
    iconImage: 'assets/base/sym-alianca.webp',
    summary:
      'Você só pode usar o efeito indicado se atualmente possuir o Marcador de Aliança da Facção exibida (alcançado primeiro em 4 de Influência).',
    sourceId: 'base',
  },
  {
    id: 'icon-anel-do-sinete',
    category: 'icon',
    titlePt: 'Anel do Sinete',
    titleEn: 'Signet Ring',
    iconImage: 'assets/base/sym-anel-do-sinete.webp',
    summary:
      'Ao jogar sua carta Anel do Sinete em um Turno do Agente, você dispara a habilidade exclusiva do Anel do Sinete impressa à direita do seu Líder.',
    sourceId: 'base',
  },
  {
    id: 'icon-baralho-inicial',
    category: 'icon',
    titlePt: 'Símbolo do Baralho Inicial',
    titleEn: 'Starting Deck Symbol',
    aliasesPt: ['Cartas iniciais'],
    iconImage: 'assets/base/sym-baralho-inicial.webp',
    summary:
      'O pequeno losango branco à esquerda do título identifica as 10 cartas que compõem o baralho inicial igual de cada jogador (útil para saber quais cartas fracas priorizar na hora de Excluir).',
    sourceId: 'base',
  },
  {
    id: 'icon-combate-espadas',
    category: 'icon',
    titlePt: 'Espaço de Combate (Espadas Cruzadas)',
    titleEn: 'Combat Space Symbol',
    aliasesPt: ['Enviar tropas ao conflito'],
    iconImage: 'assets/base/sym-combate-espadas.webp',
    summary:
      'Espaços com ilustração de deserto e duas espadas brancas cruzadas no canto inferior direito permitem enviar ao Conflito as tropas recrutadas naquele turno + até 2 tropas adicionais da guarnição.',
    sourceId: 'base',
  },
  {
    id: 'icon-comprar-carta',
    category: 'icon',
    titlePt: 'Comprar Carta',
    titleEn: 'Draw a Card',
    iconImage: 'assets/base/sym-comprar-carta.webp',
    summary:
      'Compre uma carta do seu baralho. Se o baralho acabar, reembaralhe sua Pilha de Descarte para formar um novo baralho e continue comprando.',
    sourceId: 'base',
  },
  {
    id: 'icon-comprar-intriga',
    category: 'icon',
    titlePt: 'Comprar Carta de Intriga',
    titleEn: 'Draw an Intrigue Card',
    iconImage: 'assets/base/sym-comprar-intriga.webp',
    summary:
      'Compre do Baralho de Intriga e mantenha virada para baixo separada do baralho. Você pode consultá-la a qualquer momento e só revela quando jogar.',
    sourceId: 'base',
  },
  {
    id: 'icon-controle',
    category: 'icon',
    titlePt: 'Controle de Espaço (Bandeira)',
    titleEn: 'Control Banner',
    aliasesPt: ['Marcador de Controle', 'Bônus Defensivo'],
    iconImage: 'assets/base/sym-controle.webp',
    summary:
      'Vencer um Conflito de Arrakina, Cartago ou Bacia Imperial coloca seu Marcador de Controle na bandeira do local. Sempre que qualquer jogador enviar Agente ali, você ganha o bônus (1 Solari ou 1 Especiaria). Se surgir novo Conflito por esse local, você pode enviar 1 tropa do estoque como Bônus Defensivo.',
    sourceId: 'base',
  },
  {
    id: 'icon-espada',
    category: 'icon',
    titlePt: 'Espada (Força de Combate)',
    titleEn: 'Sword / Combat Strength',
    iconImage: 'assets/base/sym-espada.webp',
    summary:
      'Cada espada revelada no Turno de Revelar soma +1 de força no Conflito — desde que você tenha ao menos 1 tropa no Conflito.',
    sourceId: 'base',
  },
  {
    id: 'icon-excluir',
    category: 'icon',
    titlePt: 'Excluir uma Carta (X Preto)',
    titleEn: 'Trash a Card',
    aliasesPt: ['remover carta'],
    iconImage: 'assets/base/sym-excluir.webp',
    summary:
      'Remova permanentemente 1 carta da sua mão, Pilha de Descarte ou em jogo até o fim da partida (cartas da Reserva voltam às suas pilhas). Excluir é opcional, salvo quando for pagamento de custo ou quando a carta mandar excluir a si própria.',
    sourceId: 'base',
  },
  {
    id: 'icon-fabricante',
    category: 'icon',
    titlePt: 'Fabricante',
    titleEn: 'Maker',
    aliasesPt: ['Verme da Areia', 'Especiaria bônus'],
    iconImage: 'assets/base/sym-fabricante.webp',
    summary:
      'Os 3 espaços com este ícone (A Grande Chã, Bacia Hagga e Bacia Imperial) acumulam +1 Especiaria bônus na Fase 4 sempre que ficarem sem Agente. Quem enviar Agente leva a base + todo o bônus acumulado.',
    sourceId: 'base',
  },
  {
    id: 'icon-influencia',
    category: 'icon',
    titlePt: 'Ganhar Influência com uma Facção',
    titleEn: 'Gain Faction Influence',
    aliasesPt: ['Trilha de Influência'],
    iconImage: 'assets/base/sym-influencia-faccoes.webp',
    summary:
      'Avance seu cubo 1 espaço na Trilha de Influência da Facção específica exibida no losango (Imperador, Guilda Espacial, Bene Gesserit ou Fremen).',
    sourceId: 'base',
  },
  {
    id: 'icon-influencia-escolha',
    category: 'icon',
    titlePt: 'Ganhar 1, Ganhar 2 ou Perder 1 Influência (?)',
    titleEn: 'Gain / Lose Influence (Any Faction)',
    aliasesPt: ['Escolher Facção'],
    iconImage: 'assets/base/sym-influencia-escolha.webp',
    summary:
      'Escolha qualquer uma das quatro Facções para subir 1, subir 2 (seta dupla — ambos os pontos precisam ir para a MESMA Facção) ou perder 1 de Influência (seta vermelha para baixo).',
    sourceId: 'base',
  },
  {
    id: 'icon-requisito-influencia',
    category: 'icon',
    titlePt: 'Requisito de Influência',
    titleEn: 'Influence Requirement',
    iconImage: 'assets/base/sym-requisito-influencia.webp',
    summary:
      'Você só pode usar o espaço ou efeito se já tiver ao menos o valor mínimo de Influência mostrado com aquela Facção (ex.: Sietch Tabr exige 2+ Fremen).',
    sourceId: 'base',
  },
  {
    id: 'icon-mentat',
    category: 'icon',
    titlePt: 'Mentat',
    titleEn: 'Mentat',
    iconImage: 'assets/base/mentat-piece.webp',
    summary:
      'Coloque o Mentat sobre seu Líder para usá-lo como um Agente extra nesta rodada. Só pode ser pego do espaço dele no Landsraad (salvo se ganho como recompensa de Conflito, quando é mantido para a próxima rodada).',
    sourceId: 'base',
  },
  {
    id: 'icon-pagando-custo',
    category: 'icon',
    titlePt: 'Pagando um Custo (Setas → ↓ ▾)',
    titleEn: 'Paying a Cost Arrow',
    iconImage: 'assets/base/sym-seta-custo.webp',
    summary:
      'Tudo à esquerda (ou acima) da seta é custo opcional; tudo à direita (ou abaixo) é o efeito. Você nunca é obrigado a pagar em cartas normais, mas só pode pagar no máximo uma vez por turno.',
    sourceId: 'base',
  },
  {
    id: 'icon-persuasao',
    category: 'icon',
    titlePt: 'Persuasão',
    titleEn: 'Persuasion',
    iconImage: 'assets/base/sym-persuasao.webp',
    summary:
      'Moeda temporária gerada no Turno de Revelar para adquirir cartas da Linha Imperial ou da Reserva (custo exibido no losango azul do canto superior direito). Não é acumulável entre rodadas: sobrou, perdeu.',
    sourceId: 'base',
  },
  {
    id: 'icon-ponto-vitoria',
    category: 'icon',
    titlePt: 'Ponto de Vitória (PV)',
    titleEn: 'Victory Point (VP)',
    iconImage: 'assets/base/sym-ponto-vitoria.webp',
    summary:
      'Avance seu marcador na Trilha de Pontuação. Chegar a 10 PV ativa o Fim de Jogo ao término da rodada (você pode passar de 12 PV mesmo a trilha terminando no 12).',
    sourceId: 'base',
  },
  {
    id: 'icon-recursos',
    category: 'icon',
    titlePt: 'Recursos: Solari, Especiaria e Água',
    titleEn: 'Resources: Solari, Spice, Water',
    iconImage: 'assets/base/resources-trio.webp',
    summary:
      'Solari (moeda prata do Landsraad), Especiaria (hexágono laranja do deserto) e Água (gota azul preciosa). Pague ou receba do banco conforme indicado.',
    sourceId: 'base',
  },
  {
    id: 'icon-roubar-intriga',
    category: 'icon',
    titlePt: 'Roubar Intriga',
    titleEn: 'Steal Intrigue',
    iconImage: 'assets/base/sym-roubar-intriga.webp',
    summary:
      'Cada oponente que possuir 4 ou mais Cartas de Intriga deve entregar uma delas (escolhida aleatoriamente) para você.',
    sourceId: 'base',
  },
  {
    id: 'icon-tropa',
    category: 'icon',
    titlePt: 'Tropa (Recrutar)',
    titleEn: 'Troop (Recruit)',
    iconImage: 'assets/base/sym-tropa.webp',
    summary:
      'Pegue 1 tropa do seu estoque e coloque-a na sua guarnição. Se você a recrutou durante um turno em que enviou Agente a um espaço de Combate, pode mandá-la direto para o Conflito.',
    sourceId: 'base',
  },

  // =========================================================================
  // TERMOS OFICIAIS (Manual p. 16 — termos puramente textuais sem ícone próprio)
  // =========================================================================
  {
    id: 'term-chamar',
    category: 'term',
    titlePt: 'Chamar um Agente',
    titleEn: 'Recall an Agent',
    summary:
      'Quando um efeito manda chamar um Agente, devolva-o para o seu Líder para poder enviá-lo novamente em outro Turno do Agente na mesma rodada.',
    sourceId: 'base',
  },
  {
    id: 'term-descarte',
    category: 'term',
    titlePt: 'Descartar uma Carta',
    titleEn: 'Discard',
    summary:
      'Sempre significa descartar uma carta da sua MÃO (nunca uma Carta de Intriga), salvo instrução explícita em contrário.',
    sourceId: 'base',
  },
  {
    id: 'term-em-jogo',
    category: 'term',
    titlePt: 'Em Jogo',
    titleEn: 'In Play',
    summary:
      'Cartas usadas nos seus Turnos do Agente e cartas mostradas no seu Turno de Revelar permanecem "em jogo" até você limpá-las para a Pilha de Descarte no fim do seu Turno de Revelar.',
    sourceId: 'base',
  },
  {
    id: 'term-laco-fremen',
    category: 'term',
    titlePt: 'Laço Fremen',
    titleEn: 'Fremen Bond',
    summary:
      'Aparece em texto ("Laço Fremen:" / "Fremen Bond:") na Caixa de Revelar sem ícone separado. Ativa se você tiver ao menos OUTRA carta Fremen em jogo na rodada. Duas cartas com Laço Fremen ativam uma à outra independentemente da ordem em que foram jogadas.',
    sourceId: 'base',
  },
  {
    id: 'term-perder-tropa',
    category: 'term',
    titlePt: 'Perder uma Tropa',
    titleEn: 'Lose a Troop',
    summary: 'Ao perder uma tropa, devolva-a ao seu ESTOQUE (nunca à guarnição).',
    sourceId: 'base',
  },
  {
    id: 'term-recuar',
    category: 'term',
    titlePt: 'Recuar Tropa',
    titleEn: 'Retreat',
    aliasesPt: ['Chani', 'Mobilização Rápida'],
    aliasesEn: ['Rapid Mobilization'],
    summary:
      'Move a tropa da área de Conflito de volta para a sua guarnição. Quando uma carta diz "qualquer número de tropas" (ex.: Chani, Mobilização Rápida), você pode escolher zero.',
    sourceId: 'base',
  },

  // =========================================================================
  // CLARIFICAÇÕES OFICIAIS (Manual p. 13) + FAQ DO JOGO BASE (PT/EN)
  // =========================================================================
  {
    id: 'faq-missionaria-protectiva',
    category: 'faq',
    titlePt: 'Missionaria Protectiva (Errata)',
    titleEn: 'Missionaria Protectiva',
    summary:
      'Esta carta pertence oficialmente à Facção Bene Gesserit (algumas primeiras impressões em inglês omitiram o selo abaixo do título). Há 2 cópias no Baralho Imperial.',
    sourceId: 'base',
  },
  {
    id: 'faq-a-voz',
    category: 'faq',
    titlePt: 'A Voz',
    titleEn: 'The Voice',
    summary:
      'Marque um espaço do tabuleiro com um Marcador de Controle disponível e remova-o no seu próximo turno: apenas oponentes ficam impedidos de enviar Agentes lá por 1 turno (inclusive bloqueia Kwisatz Haderach).',
    sourceId: 'base',
  },
  {
    id: 'faq-alianca-perda',
    category: 'faq',
    titlePt: 'Perder Influência tendo Aliança',
    titleEn: 'Alliance Token Loss',
    summary:
      'Se você tiver o Marcador de Aliança e perder Influência nessa Facção, perde a Aliança em dois casos: (1) se já estava empatado com outro jogador (ele pega a Aliança; se empatado com mais de um, você escolhe quem pega); ou (2) se cair para 3 ou menos (se ninguém tiver 4+, o marcador volta ao tabuleiro).',
    sourceId: 'base',
  },
  {
    id: 'faq-missao-assassinato',
    category: 'faq',
    titlePt: 'Missão de Assassinato',
    titleEn: 'Assassination Mission',
    summary:
      'A carta não se exclui sozinha: você precisa usar outro efeito de exclusão (como Reprodução Seletiva ou outra carta) para excluí-la e receber os 4 Solari.',
    sourceId: 'base',
  },
  {
    id: 'faq-barao-harkonnen',
    category: 'faq',
    titlePt: 'Barão Vladimir Harkonnen (Golpe de Mestre)',
    titleEn: 'Baron Vladimir Harkonnen — Masterstroke',
    summary:
      'Você escolhe as duas Facções em segredo após concluir toda a preparação e antes da 1ª rodada. Só pode revelar as escolhas e ganhar a Influência uma única vez na partida.',
    sourceId: 'base',
  },
  {
    id: 'faq-carryall',
    category: 'faq',
    titlePt: 'Carryall (Transporte de Colheitadeira)',
    titleEn: 'Carryall',
    summary:
      'A Especiaria base colhida que esta carta considera é exatamente 1 na Bacia Imperial, 2 na Bacia Hagga e 3 em A Grande Chã (sem contar bônus acumulados).',
    sourceId: 'base',
  },
  {
    id: 'faq-conflito-jogadores',
    category: 'faq',
    titlePt: 'Recompensas de Conflito (3 vs. 4 jogadores)',
    titleEn: 'Conflict Rewards',
    summary:
      'A 3ª recompensa da Carta de Conflito só existe em partidas com 4 jogadores. Em 3 jogadores, apenas 1º e 2º lugares existem.',
    sourceId: 'base',
  },
  {
    id: 'faq-monopolize-mercado',
    category: 'faq',
    titlePt: 'Monopolize o Mercado',
    titleEn: 'Corner the Market',
    aliasesPt: ['Encurrale o Mercado'],
    summary:
      'Conte todas as cartas A Especiaria Deve Fluir no seu baralho e Pilha de Descarte. As duas condições de +1 PV são independentes: você ganha 1 PV se tiver ao menos duas cópias e 1 PV se tiver estritamente mais cópias do que cada oponente individualmente (empate não serve).',
    sourceId: 'base',
  },
  {
    id: 'faq-contratacao-calculada',
    category: 'faq',
    titlePt: 'Contratação Calculada',
    titleEn: 'Calculated Hire',
    summary:
      'Esta Carta de Intriga só pode pegar o Mentat se ele ainda estiver em sua posição inicial no Conselho do Landsraad.',
    sourceId: 'base',
  },
  {
    id: 'faq-ilban-richese',
    category: 'faq',
    titlePt: 'Conde Ilban Richese (Negociador Implacável)',
    titleEn: 'Count Ilban Richese — Ruthless Negotiator',
    summary:
      'Funciona somente ao pagar Solari pelo custo impresso em um espaço do tabuleiro — nunca ao pagar Solari em habilidades de cartas.',
    sourceId: 'base',
  },
  {
    id: 'faq-ariana-thorvald',
    category: 'faq',
    titlePt: 'Condessa Ariana Thorvald (Viciada em Especiaria)',
    titleEn: 'Countess Ariana Thorvald — Spice Addict',
    summary:
      'A habilidade não é opcional e aplica-se apenas à Especiaria colhida ao enviar um Agente para A Grande Chã, Bacia Hagga ou Bacia Imperial.',
    sourceId: 'base',
  },
  {
    id: 'faq-cruz-dupla',
    category: 'faq',
    titlePt: 'Traição / Cruz Dupla',
    titleEn: 'Double Cross',
    summary:
      'Pelo menos um oponente precisa ter ao menos 1 tropa no Conflito para você poder jogar esta Carta de Intriga (porém você não precisa ter tropas no estoque).',
    sourceId: 'base',
  },
  {
    id: 'faq-exija-respeito',
    category: 'faq',
    titlePt: 'Exija Respeito & Ao Vencedor...',
    titleEn: 'Demand Respect & To the Victor...',
    summary:
      'Se vencer um Conflito que dá Especiaria, você pode receber essa Especiaria primeiro (ou jogar Ao Vencedor... para ganhá-la) e em seguida usá-la para pagar Exija Respeito.',
    sourceId: 'base',
  },
  {
    id: 'faq-banqueiros-guilda',
    category: 'faq',
    titlePt: 'Banqueiros da Guilda',
    titleEn: 'Guild Bankers',
    summary:
      'O desconto no custo se aplica a CADA cópia de A Especiaria Deve Fluir que você adquirir durante o seu turno.',
    sourceId: 'base',
  },
  {
    id: 'faq-gun-thopter',
    category: 'faq',
    titlePt: 'Tóptero Armado',
    titleEn: 'Gun Thopter',
    summary: 'Um oponente sem tropas na guarnição não é afetado pela Caixa do Agente desta carta.',
    sourceId: 'base',
  },
  {
    id: 'faq-helena-richese',
    category: 'faq',
    titlePt: 'Helena Richese (Manipular)',
    titleEn: 'Helena Richese — Manipulate',
    summary:
      'Seus oponentes não podem comprar a carta separada por Manipular. Se você não adquiri-la até o fim do seu próximo Turno de Revelar, remova-a do jogo.',
    sourceId: 'base',
  },
  {
    id: 'faq-espiao-imperial',
    category: 'faq',
    titlePt: 'Espião Imperial',
    titleEn: 'Imperial Spy',
    summary:
      'Você só compra a Carta de Intriga quando usa a habilidade da própria carta para excluir a si mesma (excluí-la por outros meios não compra Intriga).',
    sourceId: 'base',
  },
  {
    id: 'faq-cartas-intriga-regras',
    category: 'faq',
    titlePt: 'Regras Gerais de Cartas de Intriga',
    titleEn: 'Intrigue Cards Timing & Costs',
    aliasesPt: ['Carisma', 'Suborno', 'Dispensa de Conselheiro'],
    aliasesEn: ['Charisma', 'Bribery', 'Councilor Dispensation'],
    summary:
      'Você sempre precisa cumprir todas as condições e pagar os custos (ex.: ter assento no Alto Conselho para jogar Dispensa de Conselheiro; pagar 2 Solari em Suborno). Cartas de Trama que valem no próximo Turno de Revelar ficam viradas para cima na sua frente até serem usadas. Se o Baralho de Intriga acabar, embaralhe o descarte de Intriga.',
    sourceId: 'base',
  },
  {
    id: 'faq-kwisatz-haderach',
    category: 'faq',
    titlePt: 'Kwisatz Haderach',
    titleEn: 'Kwisatz Haderach',
    summary:
      'Pode ser jogada mesmo sem Agentes sobrando no Líder, pois permite mover um Agente já presente no tabuleiro (inclusive para o mesmo espaço). Ainda respeita espaços de uso único (Alto Conselho, Espadachim) e o bloqueio de A Voz. Se você retirar um Agente de um Fabricante e ele continuar vazio na Fase 4, acumula Especiaria normalmente.',
    sourceId: 'base',
  },
  {
    id: 'faq-liet-kynes',
    category: 'faq',
    titlePt: 'Liet Kynes',
    titleEn: 'Liet Kynes',
    summary:
      'Conta tanto cartas jogadas nos seus Turnos do Agente nesta rodada quanto cartas reveladas no seu Turno de Revelar atual (todas estão "em jogo").',
    sourceId: 'base',
  },
  {
    id: 'faq-efeitos-opcionais',
    category: 'faq',
    titlePt: 'Quais efeitos são opcionais?',
    titleEn: 'Optional Effects',
    summary:
      'Quase todos os efeitos de espaços e cartas são obrigatórios, EXCETO: (1) quando o texto diz "você pode"; (2) quando há uma seta de custo → (exceto em Cartas de Intriga, onde o custo é obrigatório ao jogá-la); ou (3) excluir via ícone "X preto" (salvo quando a carta ordena excluir a si mesma sem seta).',
    sourceId: 'base',
  },
  {
    id: 'faq-pagar-custo-uma-vez',
    category: 'faq',
    titlePt: 'Posso pagar o custo da seta (→) mais de uma vez?',
    titleEn: 'Paying Cost Arrow Once',
    aliasesPt: ['Duncan Idaho', 'Acampamento Fremen'],
    summary:
      'Não! Você só pode pagar o custo de uma seta uma única vez por carta/turno (ex.: com Duncan Idaho você pode pagar 1 Água por 1 tropa + 1 carta, mas nunca 2 Águas por 2 tropas + 2 cartas).',
    sourceId: 'base',
  },
  {
    id: 'faq-paul-farejador',
    category: 'faq',
    titlePt: 'Paul Atreides & Farejador de Veneno',
    titleEn: 'Paul Atreides & Poison Snooper',
    summary:
      'Você não pode olhar o topo do baralho se ele estiver vazio (o descarte só é reembaralhado quando precisar comprar carta). E se você comprar carta durante seu Turno de Revelar (ex.: Farejador de Veneno ou Refocar), revele e use essa carta imediatamente no mesmo turno!',
    sourceId: 'base',
  },
  {
    id: 'faq-planos-dentro-planos',
    category: 'faq',
    titlePt: 'Planos dentro de Planos',
    titleEn: 'Plans Within Plans',
    summary:
      'Cada Trilha de Influência tem 6 espaços (0 a 6). Ter 3 de Influência significa estar um espaço acima da marca do 1º Ponto de Vitória (espaço 2).',
    sourceId: 'base',
  },
  {
    id: 'faq-missao-recrutamento',
    category: 'faq',
    titlePt: 'Missão de Recrutamento',
    titleEn: 'Recruitment Mission',
    summary:
      'Aplica-se apenas ao seu Turno de Revelar desta rodada (não a cartas adquiridas em Turnos de Agente). Se comprar mais de uma carta no Revelar, pode escolher separadamente para cada uma se vai para o topo do baralho ou para a Pilha de Descarte.',
    sourceId: 'base',
  },
  {
    id: 'faq-refocar',
    category: 'faq',
    titlePt: 'Refocar',
    titleEn: 'Refocus',
    summary:
      'Se sua Pilha de Descarte estiver vazia ao jogar Refocar, apenas reembaralhe seu baralho. Se comprada/usada durante o Turno de Revelar, a carta comprada é revelada imediatamente no mesmo turno.',
    sourceId: 'base',
  },
  {
    id: 'faq-mohiam-teste',
    category: 'faq',
    titlePt: 'Reverenda Madre Mohiam & Teste de Humanidade',
    titleEn: 'Reverend Mother Mohiam & Test of Humanity',
    summary:
      'Os oponentes escolhem em sentido horário a partir da sua esquerda qual carta da mão descartar (nunca aleatório). Em Teste de Humanidade, cada oponente precisa escolher uma opção que realmente consiga cumprir.',
    sourceId: 'base',
  },
  {
    id: 'faq-mudanca-lealdades',
    category: 'faq',
    titlePt: 'Mudança de Lealdades',
    titleEn: 'Shifting Allegiances',
    summary:
      'Você precisa realmente pagar o custo (perder 1 Influência onde tenha ao menos 1). Se quiser, pode perder e ganhar na mesma Facção (saldo líquido de +1 Influência nela).',
    sourceId: 'base',
  },
  {
    id: 'faq-especiaria-deve-fluir',
    category: 'faq',
    titlePt: 'A Especiaria Deve Fluir (se for excluída)',
    titleEn: 'The Spice Must Flow',
    summary:
      'Você mantém permanentemente o Ponto de Vitória ganho ao adquirir A Especiaria Deve Fluir mesmo que exclua a carta do baralho mais tarde.',
    sourceId: 'base',
  },
  {
    id: 'faq-suspensao-bindu',
    category: 'faq',
    titlePt: 'Suspensão Bindu',
    titleEn: 'Bindu Suspension',
    summary:
      'Só pode ser jogada no início do seu turno, antes de fazer qualquer outra ação. Você compra 1 carta e depois pode escolher passar seu turno.',
    sourceId: 'base',
  },
  {
    id: 'faq-incidente-encenado',
    category: 'faq',
    titlePt: 'Incidente Encenado',
    titleEn: 'Staged Incident',
    summary:
      'Reduz sua força na Trilha de Combate como qualquer outro ajuste de Intriga de Combate (sem descer abaixo de 0).',
    sourceId: 'base',
  },
  {
    id: 'faq-tropas-limite-envio',
    category: 'faq',
    titlePt: 'Envio de Tropas em Espaço de Combate',
    titleEn: 'Deploying Troops',
    summary:
      'Tropas recrutadas sempre vêm do seu estoque (nunca "recrute" da guarnição para burlar o limite de até 2 tropas da guarnição). Por outro lado, QUALQUER tropa recrutada naquele turno — venha do espaço, da carta jogada ou de uma Carta de Intriga — pode ser enviada direto ao Conflito junto com até 2 da guarnição!',
    sourceId: 'base',
  },
  {
    id: 'faq-emboscada-intriga-combate',
    category: 'faq',
    titlePt: 'Emboscada e Ordem de Intriga de Combate',
    titleEn: 'Ambush & Combat Intrigue Timing',
    aliasesPt: ['Passar no combate', 'Cartas de Intriga de Combate'],
    aliasesEn: ['Ambush', 'Passing in Combat'],
    summary:
      'Emboscada (Ambush) soma +4 de força imediatamente na Trilha de Combate (exige ao menos 1 tropa no Conflito). Mesmo se você já passou sua vez na Fase de Combate, volta a poder jogar Intrigas caso outro jogador jogue uma carta depois — o Combate só fecha quando todos passarem consecutivamente.',
    sourceId: 'base',
  },
  {
    id: 'faq-quando-vence-conflito',
    category: 'faq',
    titlePt: 'Cartas "Quando você vence um Conflito"',
    titleEn: 'When You Win a Conflict',
    summary:
      'Não podem ser jogadas em caso de empate pelo 1º lugar (ninguém vence). Se você ganhar uma dessas Cartas de Intriga como recompensa do próprio Conflito que acabou de vencer, pode jogá-la imediatamente!',
    sourceId: 'base',
  },
]

import type { OverviewData } from '../../types'

export const OVERVIEW_DATA: OverviewData = {
  quote: '“Aquele que controla a especiaria, controla o universo...”',
  heroTitle: 'Duna: Imperium — Guia para sua Primeira Partida',
  heroSubtitle:
    'Tudo o que você precisa entender antes de entrar no Duna: Imperium Digital: como as cartas controlam seus Agentes, como o Combate decide rodadas e onde estão os 10 Pontos de Vitória.',
  heroImage: 'assets/base/hero-sandworm.webp',
  startingDeckImage: 'assets/base/starting-deck.webp',
  resourcesImage: 'assets/base/resources-trio.webp',
  digitalSummary: [
    {
      title: 'O cliente digital cuida da mesa física',
      detail:
        'No Duna: Imperium Digital, você não precisa montar o Baralho de Conflito, embaralhar montes nem controlar o banco. Sua atenção vai 100% para as decisões táticas.',
    },
    {
      title: 'Construção de Baralho + Alocação de Trabalhadores',
      detail:
        'Suas cartas fazem duas coisas opostas: as que você joga enviam Agentes ao tabuleiro; as que sobram na mão são reveladas no fim do turno para gerar Persuasão (comprar cartas melhores) e Espadas (força no Combate).',
    },
    {
      title: 'Corrida até 10 Pontos de Vitória (ou 10 rodadas)',
      detail:
        'A partida termina ao fim da rodada em que alguém alcançar 10 PV ou quando o Baralho de Conflito (10 cartas) acabar. Se empatar em pontos, vale a ordem: Especiaria → Solari → Água → Tropas Guarnecidas.',
    },
  ],
  victoryPaths: [
    {
      title: 'Influência com Facções',
      points: '+1 PV por Facção',
      detail:
        'Chegar ao nível 2 na Trilha de Influência de Imperador, Guilda Espacial, Bene Gesserit ou Fremen vale 1 PV (você perde esse ponto se cair abaixo de 2).',
    },
    {
      title: 'Alianças de Facção',
      points: '+1 PV (roubável)',
      detail:
        'O primeiro a chegar em 4 de Influência pega o Marcador de Aliança (+1 PV). Se outro jogador ultrapassá-lo nessa trilha, ele toma o marcador e o ponto.',
    },
    {
      title: 'Vencer Conflitos',
      points: '1 a 2 PV por carta',
      detail:
        'Toda rodada revela uma Carta de Conflito com recompensas crescentes (Conflito I, II e III). Os Conflitos finais costumam definir o vencedor.',
    },
    {
      title: 'A Especiaria Deve Fluir',
      points: '+1 PV permanente',
      detail:
        'Carta da Reserva que custa 9 de Persuasão e concede 1 PV imediato ao ser adquirida — e você mantém esse ponto mesmo se excluir a carta depois.',
    },
    {
      title: 'Cartas de Intriga de Fim de Jogo',
      points: 'Pontos surpresa',
      detail:
        'Cartas secretas reveladas apenas na Fase 5 quando o fim de jogo dispara, podendo virar o placar no último segundo.',
    },
  ],
  startingState: [
    {
      label: 'Baralho inicial',
      value: '10 cartas iguais',
      note: 'Todos começam com exatamente as mesmas 10 cartas, embaralhadas à esquerda do Líder.',
    },
    {
      label: 'Agentes',
      value: '2 disponíveis',
      note: 'Você começa com 2 Agentes sobre o Líder e pode destravar o 3º permanentemente no espaço Espadachim (8 Solari).',
    },
    {
      label: 'Recursos iniciais',
      value: '1 Água · 0 Solari · 0 Especiaria',
      note: 'A água é preciosa no deserto: ela destrava colheita pesada de Especiaria ou compra de cartas.',
    },
    {
      label: 'Tropas iniciais',
      value: '3 na guarnição',
      note: 'Mais 9 tropas ficam no seu estoque para serem recrutadas durante o jogo (total de 12 tropas).',
    },
    {
      label: 'Pontos de Vitória',
      value: '0 PV (3 jog.) · 1 PV (4 jog.)',
      note: 'Em partidas de 4 jogadores, todos já largam no espaço 1 da Trilha de Pontuação.',
    },
  ],
  startingDeck: [
    {
      id: 'argumento-convincente',
      namePt: 'Argumento Convincente',
      nameEn: 'Convincing Argument',
      quantity: 2,
      agentIcons: [],
      agentEffect: 'Sem ícone de Agente — não envia Agentes.',
      revealEffect: '2 de Persuasão.',
      tip: 'Guarde sempre para o Turno de Revelar: é sua principal fonte inicial de Persuasão.',
    },
    {
      id: 'adaga',
      namePt: 'Adaga',
      nameEn: 'Dagger',
      quantity: 2,
      agentIcons: ['landsraad'],
      agentEffect: 'Sem efeito extra na caixa do Agente.',
      revealEffect: '1 Espada (+1 força no Combate, se tiver tropa no Conflito).',
      tip: 'Ótima para ir ao Landsraad cedo ou somar força extra no Turno de Revelar.',
    },
    {
      id: 'diplomacia',
      namePt: 'Diplomacia',
      nameEn: 'Diplomacy',
      quantity: 1,
      agentIcons: ['imperador', 'guilda', 'bene-gesserit', 'fremen'],
      agentEffect: 'Sem efeito extra na caixa do Agente.',
      revealEffect: '1 de Persuasão.',
      tip: 'Coringa para acessar qualquer uma das 4 Facções logo nas primeiras rodadas.',
    },
    {
      id: 'duna-planeta-deserto',
      namePt: 'Duna, o Planeta Deserto',
      nameEn: 'Dune, the Desert Planet',
      quantity: 2,
      agentIcons: ['especiaria'],
      agentEffect: 'Sem efeito extra na caixa do Agente.',
      revealEffect: '1 de Persuasão.',
      tip: 'Sua chave para minerar Especiaria no deserto ou vender na CHOAM.',
    },
    {
      id: 'reconhecimento',
      namePt: 'Reconhecimento',
      nameEn: 'Reconnaissance',
      quantity: 1,
      agentIcons: ['cidade'],
      agentEffect: 'Sem efeito extra na caixa do Agente.',
      revealEffect: '1 de Persuasão.',
      tip: 'Leva Agentes às Cidades de Arrakis (Arrakina, Cartago, Estação de Pesquisa ou Sietch Tabr).',
    },
    {
      id: 'buscar-aliados',
      namePt: 'Buscar Aliados',
      nameEn: 'Seek Allies',
      quantity: 1,
      agentIcons: ['imperador', 'guilda', 'bene-gesserit', 'fremen'],
      agentEffect: 'Exclua esta carta (obrigatório quando usada em Turno do Agente).',
      revealEffect: 'Nenhum efeito de Revelar.',
      tip: 'Ajuda a subir numa Facção e enxuga seu baralho ao mesmo tempo.',
    },
    {
      id: 'anel-do-sinete',
      namePt: 'Anel do Sinete',
      nameEn: 'Signet Ring',
      quantity: 1,
      agentIcons: ['landsraad', 'cidade', 'especiaria'],
      agentEffect: 'Ativa a habilidade exclusiva do Anel do Sinete do seu Líder.',
      revealEffect: '1 de Persuasão.',
      tip: 'Muito versátil nos espaços do tabuleiro e ativa o poder característico do seu Líder.',
    },
  ],
}

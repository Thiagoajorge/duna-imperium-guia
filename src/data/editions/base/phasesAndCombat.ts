import type { CombatPreset, CombatUnitType, PhaseSummary } from '../../types'

export const PHASES_DATA: readonly PhaseSummary[] = [
  {
    number: 1,
    namePt: 'Começo da Rodada',
    nameEn: 'Round Start',
    shortRule: 'Revele a nova Carta de Conflito e compre 5 cartas do seu baralho.',
    details: [
      'A próxima Carta de Conflito do topo do Baralho de Conflito é virada para cima (definindo os prêmios em disputa nesta rodada).',
      'Se o Conflito disputa um local que você já controla (Arrakina, Cartago ou Bacia Imperial), você recebe o Bônus Defensivo: pode enviar 1 tropa do seu estoque direto ao Conflito.',
      'Cada jogador compra 5 cartas do próprio baralho. Se o baralho acabar no meio da compra, a Pilha de Descarte é reembaralhada para formar o novo baralho.',
    ],
    watchOut:
      'Você NÃO embaralha o descarte no começo de toda rodada — só quando o baralho fica vazio na hora de comprar uma carta.',
  },
  {
    number: 2,
    namePt: 'Turnos do Jogador',
    nameEn: 'Player Turns',
    shortRule: 'Alternem Turnos do Agente até cada um escolher fazer seu Turno de Revelar.',
    details: [
      'Começando pelo Primeiro Jogador em sentido horário, cada jogador faz um Turno do Agente (joga 1 carta com ícone compatível para enviar 1 Agente a um espaço vazio) OU um Turno de Revelar.',
      'Enviar Agente a um espaço de Combate (ilustração de deserto e espadas cruzadas) permite mandar ao Conflito tropas recrutadas naquele turno + até 2 tropas adicionais da guarnição.',
      'No Turno de Revelar, você mostra todas as cartas restantes da mão, resolve suas Caixas de Revelar, gasta Persuasão comprando cartas (que vão para o descarte), soma sua Força (tropas × 2 + espadas reveladas) e limpa todas as cartas para a Pilha de Descarte.',
      'Você pode fazer o Turno de Revelar mesmo ainda tendo Agentes sobrando — mas depois de revelar, não joga mais turnos até a Fase 3.',
    ],
    watchOut:
      'Cartas de Intriga de Trama podem ser jogadas a qualquer momento durante seu próprio Turno do Agente ou de Revelar. Persuasão não usada é perdida.',
  },
  {
    number: 3,
    namePt: 'Combate',
    nameEn: 'Combat',
    shortRule: 'Joguem Cartas de Intriga de Combate, distribuam recompensas e esvaziem o Conflito.',
    details: [
      'Começando pelo Primeiro Jogador em sentido horário, cada jogador com ao menos 1 tropa no Conflito pode jogar quantas Cartas de Intriga de Combate quiser ou passar.',
      'Mesmo se você já passou antes, terá nova oportunidade se alguém jogar uma Intriga depois. O Combate só fecha quando todos passarem consecutivamente.',
      'O jogador com maior força vence e leva a 1ª recompensa; o 2º leva a segunda; em partidas de 4 jogadores (apenas), o 3º leva a terceira.',
      'Jogadores com 0 de força nunca recebem recompensa. Em empates, os empatados caem para a recompensa seguinte (empate no 1º → ninguém vence e todos empatados levam a 2ª recompensa).',
      'Ao final, todas as tropas do Conflito voltam ao ESTOQUE (não à guarnição) e a Trilha de Combate zera.',
    ],
    watchOut:
      'Sem ao menos 1 tropa no Conflito, sua força é SEMPRE 0 — espadas reveladas e Intrigas não contam. Cartas "quando você vence um Conflito" não ativam em empate pelo 1º lugar.',
  },
  {
    number: 4,
    namePt: 'Fabricantes',
    nameEn: 'Makers',
    shortRule: 'Espaços de Fabricante vazios acumulam +1 Especiaria bônus.',
    details: [
      'Verifique os três espaços de mineração do deserto: A Grande Chã, Bacia Hagga e Bacia Imperial.',
      'Para cada espaço que estiver SEM Agente, adicione +1 Especiaria bônus (somando-se ao que já havia acumulado de rodadas anteriores).',
      'Se houver um Agente no espaço, nenhuma Especiaria bônus é adicionada ali nesta rodada.',
    ],
    watchOut:
      'Espaços ignorados por 2 ou 3 rodadas viram verdadeiras minas de ouro de Especiaria!',
  },
  {
    number: 5,
    namePt: 'Chamar (e Fim de Jogo)',
    nameEn: 'Recall / Endgame',
    shortRule: 'Verifique 10 PV ou fim do Baralho de Conflito; senão, prepare a próxima rodada.',
    details: [
      'Se algum jogador tiver 10 Pontos de Vitória ou mais (ou se o Baralho de Conflito estiver vazio), o Fim de Jogo dispara.',
      'No Fim de Jogo, todos revelam e resolvem suas Cartas de Intriga de Fim de Jogo antes de declarar o vencedor.',
      'Se o jogo continuar: o Mentat volta ao Landsraad, todos os Agentes voltam aos Líderes e o marcador de Primeiro Jogador passa em sentido horário.',
    ],
    watchOut:
      'Empate em Pontos de Vitória no Fim de Jogo é decidido nesta ordem exata: Especiaria → Solari → Água → Tropas Guarnecidas.',
  },
]

export const TIEBREAKERS_DATA: readonly string[] = [
  'Especiaria',
  'Solari',
  'Água',
  'Tropas Guarnecidas',
]

export const BASE_COMBAT_UNIT_TYPES: readonly CombatUnitType[] = [
  {
    id: 'troop',
    labelPt: 'Tropas no Conflito',
    labelEn: 'Troops in Conflict',
    strength: 2,
    countsAsTroopForPresence: true,
    sourceId: 'base',
  },
]

export const COMBAT_PRESETS: readonly CombatPreset[] = [
  {
    id: 'manual-example',
    label: 'Exemplo do Manual (3 jog.)',
    description:
      'Abgail joga Emboscada (+4) e passa João (8 → 10); Denis ficou fora sem tropas e não leva prêmio.',
    playerCount: 3,
    players: [
      { id: 'p1', name: 'João', units: { troop: 2 }, swords: 4, intrigueBonus: 0 },
      { id: 'p2', name: 'Abgail', units: { troop: 3 }, swords: 0, intrigueBonus: 4 },
      { id: 'p3', name: 'Denis', units: { troop: 0 }, swords: 0, intrigueBonus: 0 },
    ],
  },
  {
    id: 'first-place-tie-4p',
    label: 'Empate no 1º lugar (4 jog.)',
    description:
      'Dois jogadores empatam em 1º (ninguém vence; ambos levam a 2ª recompensa) e o 3º ainda leva o 3º prêmio!',
    playerCount: 4,
    players: [
      { id: 'p1', name: 'Casa Atreides', units: { troop: 3 }, swords: 2, intrigueBonus: 0 },
      { id: 'p2', name: 'Casa Harkonnen', units: { troop: 2 }, swords: 0, intrigueBonus: 4 },
      { id: 'p3', name: 'Casa Richese', units: { troop: 2 }, swords: 1, intrigueBonus: 0 },
      { id: 'p4', name: 'Casa Thorvald', units: { troop: 1 }, swords: 0, intrigueBonus: 0 },
    ],
  },
  {
    id: 'zero-troops-trap',
    label: 'Pegadinha: 0 Tropas + 5 Espadas',
    description:
      'Mesmo com 5 espadas reveladas e +4 de Intriga, sem ao menos 1 tropa no Conflito a força é 0 e não há recompensa.',
    playerCount: 3,
    players: [
      { id: 'p1', name: 'Jogador sem tropas', units: { troop: 0 }, swords: 5, intrigueBonus: 4 },
      { id: 'p2', name: 'Oponente A', units: { troop: 1 }, swords: 1, intrigueBonus: 0 },
      { id: 'p3', name: 'Oponente B', units: { troop: 2 }, swords: 0, intrigueBonus: 0 },
    ],
  },
]

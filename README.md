# Duna: Imperium — Guia Interativo para Iniciantes

Guia web interativo, responsivo (mobile-first) e temático do **Duna: Imperium (Jogo Base)** em Português do Brasil (terminologia oficial da Galápagos) com busca bilíngue PT/EN, criado para preparar amigos antes de jogar **Duna: Imperium Digital**.

🔗 **Link ao vivo (GitHub Pages):** https://thiagoajorge.github.io/duna-imperium-guia/

---

## O que o guia inclui

- **Modo Consulta Interativa (6 módulos):**
  1. **Início & 10 PV:** preparação focada no cliente digital, caminhos de pontuação e o baralho inicial de 10 cartas.
  2. **Anatomia da Carta:** carta oficial de *Lady Jéssica* com hotspots clicáveis (A–G) e alternador *Turno do Agente* vs. *Turno de Revelar*.
  3. **Tabuleiro, 4 Facções e Recursos:** mapa híbrido com 8 regiões clicáveis sobre a arte oficial do tabuleiro, zoom em tela cheia (`<dialog>` nativo), diretório filtrável dos **22 espaços** do jogo base e Laboratório da Trilha de Influência (0–6) com transferência de Aliança.
  4. **As 5 Fases & Simulador de Combate:** linha do tempo das 5 fases, critérios de desempate e simulador interativo de força/empates para 3 e 4 jogadores (incluindo a regra de 0 tropas = 0 força).
  5. **Intriga, Líderes & Dicas:** os 3 tipos de Intriga (*Trama*, *Combate*, *Fim de Jogo*), anatomia do Líder + *Anel do Sinete*, os 4 Líderes de 1 ícone recomendados para a 1ª partida e dicas estratégicas oficiais.
  6. **Ícones, Termos & FAQ (Busca Bilíngue PT/EN):** busca instantânea sem acentos em português e inglês cobrindo ícones oficiais, termos, clarificações e FAQ do jogo base.
- **Modo Rodada Guiada ("Aprender na Prática"):**
  - Percorre passo a passo a rodada completa de 3 jogadores (João, Abgail e Denis — Fases 1 a 5), com estado vivo da mesa, 5 mini-desafios interativos, retomada local no navegador e links diretos para a regra completa na Consulta.

---

## Como adicionar expansões futuras (ex.: Ascensão de Ix, Imortalidade)

A aplicação usa camadas componíveis (`ExpansionLayer`) sobre o jogo base (`BASE_EDITION`):

1. Crie uma pasta em `src/data/expansions/<nome-da-expansao>/index.ts` exportando um objeto `ExpansionLayer` (veja os tipos em `src/data/types.ts`).
2. Declare apenas o que muda:
   - `spacePatches` (`replacesSpaceId`) e `addsSpaces` / `addsRegions` para alterar espaços do tabuleiro sem duplicar o jogo base.
   - `addsCombatUnitTypes` para novas unidades de combate (ex.: *Encouraçado / Dreadnought* com força 3).
   - `addsLeaders`, `addsStrategyTips` e `addsGlossaryFaq` com `sourceId` da expansão.
3. Registre a camada no array `AVAILABLE_EXPANSIONS` em `src/data/registry.ts`.
4. Assim que houver ao menos uma expansão registrada, o seletor multi-toggle no cabeçalho é ativado automaticamente.

---

## Desenvolvimento local

```bash
npm install
npm run dev       # servidor local
npm test          # suíte de testes Vitest + Testing Library
npm run lint      # oxlint
npm run build     # checagem TypeScript + build de produção em dist/
```

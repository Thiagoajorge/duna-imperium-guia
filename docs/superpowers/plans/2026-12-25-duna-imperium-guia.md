# Guia Interativo de Duna: Imperium (Jogo Base) — Plano de Implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir e publicar no GitHub Pages (`Thiagoajorge/duna-imperium-guia`) um guia web interativo, responsivo (mobile-first) e temático de *Duna: Imperium* (Jogo Base) em PT-BR com suporte de busca bilíngue PT/EN para iniciantes do *Duna: Imperium Digital*, unindo **Consulta Interativa** (6 módulos) e **Rodada Simulada Explicativa** (Fases 1–5) sobre uma arquitetura de dados componível pronta para expansões futuras.

**Architecture:** Aplicação estática React + Vite + TypeScript com Vanilla CSS (tokens temáticos de Arrakis), onde todo o conteúdo reside em camadas de dados tipadas (`src/data/editions/base/` + futuras camadas `src/data/expansions/` mescladas por uma função pura `resolveGuideData`), a lógica de regras vive em motores puros testáveis (`src/engine/`), e as artes oficiais são extraídas/otimizadas do PDF da Galápagos para `public/assets/base/*.webp` por um script local (sem commitar PDFs no repositório). A navegação usa hash URLs (`#/consulta/...`, `#/rodada/...`) para funcionar nativamente no GitHub Pages com deep-linking.

**Tech Stack:** React 19, TypeScript, Vite (com `base: '/duna-imperium-guia/'`), Vanilla CSS (custom properties, `clamp()`, `dvh`, `@container`, `<dialog>` nativo), Vitest + Testing Library (`@testing-library/react`, `jsdom`), Python (`uv run --with pymupdf --with pillow`) para extração de artes do PDF, GitHub Actions + GitHub Pages.

**Spec:** [2026-12-25-duna-imperium-guia-design.md](file:///home/antigravity/docs/superpowers/specs/2026-12-25-duna-imperium-guia-design.md)

## Global Constraints

- **Idioma e terminologia oficial PT-BR (Galápagos):** usar consistentemente *Especiaria*, *Solari*, *Água*, *Persuasão*, *Excluir* (nunca "lixo"), *Pilha de Descarte*, *Baralho*, *Guarnição*, *Estoque*, *Conflito*, *Trilha de Influência*, *Marcador de Aliança*, *Marcador de Controle*, *Dobra Espacial*, *Elo com Arrakis*, *A Especiaria Deve Fluir*, *Anel do Sinete*, *Alto Conselho*, *Espadachim*, *Mentat*, *A Grande Chã*, *Bacia Hagga*, *Bacia Imperial*, *Arrakina*, *Cartago*, *Estação de Pesquisa*, *Sietch Tabr*, *Paquete*, *Guerreiros Resistentes*, *Trajestiladores*, *Monopolize o Mercado*.
- **Filtro estrito de jogo base (3–4 jogadores):** zero entradas ou referências ativas de *Ascensão de Ix* (*Armand Ecaz*, *Ilesa Ecaz*, *Yuna Moritani*, peças tecnológicas, *Negociador*, *Dreadnought*, *Trilha de Remessa*, *Sort Through the Chaos*) ou *Casa Hagal / Modo Solo* nos dados do jogo base.
- **Política bilíngue PT/EN para o Digital:** exibir nomes originais em inglês ao lado da tradução limpa nos espaços, cartas do FAQ e termos-chave, e indexar ambos os idiomas (sem distinção de acentos) na busca.
- **Artes reais e repositório limpo:** usar somente ilustrações extraídas/otimizadas do PDF oficial da Galápagos em `public/assets/base/*.webp`; nenhum PDF original pode ser commitado no repositório público.
- **Mobile-first, acessibilidade e estética Arrakis:** sem TailwindCSS (Vanilla CSS com tokens); zero overflow horizontal em 375px e 1280px; áreas clicáveis ≥44px; contraste AA; `clamp()` com `max <= 2.5 * min`; `dvh` em vez de `vh`; `<dialog>` nativo com `showModal()`, `closedby="any"` + fallback Safari e `overscroll-behavior: contain`; `fetchpriority="high"` apenas na imagem LCP do hero; sem clichês visuais proibidos (sem roxo em dark mode como cor de UI, sem bordas neon brilhantes, sem gradientes em texto de título, sem pílula pulsante acima do título, sem fundo de grade).
- **Publicação GitHub Pages:** repositório público `Thiagoajorge/duna-imperium-guia`, deploy automático via `.github/workflows/deploy.yml`, rotas por hash `#/...`.

## Review Focus

1. **Zero tropas com espadas/intriga no Combate:** se um jogador tem `0` tropas no Conflito, mesmo revelando 5 espadas ou jogando *Emboscada* (+4), sua força final DEVE ser `0` e ele NUNCA recebe recompensa (nem 3º lugar em 4 jogadores) — testado na **Task 3**.
2. **Empates em 3 vs. 4 jogadores no Combate:** em 3 jogadores, empate pelo 2º lugar não dá recompensa (3º prêmio inexistente); em 4 jogadores, empate duplo pelo 1º lugar dá o 2º prêmio aos empatados e mantém o 3º prêmio disponível para o 3º colocado com força > 0 — testado na **Task 3**.
3. **Busca bilíngue sem acento e blindagem contra vazamento de expansões:** buscas como `"persuasao"`, `"trash"`, `"foldspace"` ou `"heighliner"` devem encontrar os itens correspondentes; buscas por `"dreadnought"`, `"armand"`, `"hagal"` ou `"remessa"` devem retornar `0` resultados no conjunto base — testado nas **Tasks 2 e 3**.
4. **Hashes malformados e `localStorage` indisponível/corrompido:** abrir `#/consulta/inexistente`, `#/rodada/999` ou rodar com `localStorage` bloqueado/JSON inválido deve cair em defaults válidos sem lançar exceção — testado na **Task 3**.
5. **Imutabilidade e patch declarativo de expansões futuras:** aplicar uma camada de expansão simulada que substitui um espaço base (`replacesSpaceId`) e adiciona uma unidade de combate (`Dreadnought = 3`) não pode mutar `BASE_EDITION` e deve refletir corretamente no conjunto resolvido e no cálculo de força — testado nas **Tasks 2 e 3**.

---

## Mapa de Arquivos do Repositório (`/home/antigravity/duna-imperium-guia`)

```
duna-imperium-guia/
├── .github/workflows/deploy.yml           # Build + deploy automático para GitHub Pages
├── docs/superpowers/
│   ├── specs/2026-12-25-duna-imperium-guia-design.md
│   └── plans/2026-12-25-duna-imperium-guia.md
├── public/assets/base/                    # Artes oficiais recortadas e otimizadas (.webp)
├── scripts/extract_assets.py              # Script reproduzível de extração do PDF Galápagos
├── index.html                             # Metadados PT-BR, fontes Cinzel + Plus Jakarta Sans
├── vite.config.ts                         # base: '/duna-imperium-guia/', config Vitest
├── src/
│   ├── main.tsx
│   ├── App.tsx                            # Orquestra hash router, estado de expansões e modos
│   ├── styles/
│   │   ├── tokens.css                     # Paleta Arrakis, tipografia fluida, espaçamentos
│   │   ├── global.css                     # Reset, acessibilidade, <dialog>, animações reduzidas
│   │   └── layout.css                     # Shell mobile-first, bottom nav, cards e grids
│   ├── data/
│   │   ├── types.ts                       # Contratos estáveis (Base + ExpansionLayer)
│   │   ├── registry.ts                    # Registro de edições/expansões disponíveis
│   │   ├── resolveGuideData.ts            # Mesclagem pura Base + camadas de expansão ativas
│   │   └── editions/base/
│   │       ├── overview.ts                # Objetivo 10 PV, início no Digital, 10 cartas iniciais
│   │       ├── cardAnatomy.ts             # Lady Jéssica A–G, Agente vs Revelar, deck-building
│   │       ├── boardAndFactions.ts        # 8 regiões clicáveis, 22 espaços PT/EN, 4 Facções
│   │       ├── phasesAndCombat.ts         # 5 fases, desempates, unidades base, presets combate
│   │       ├── intrigueAndLeaders.ts      # 3 tipos Intriga, 4 Líderes 1-ícone, Leto, Dicas p.14
│   │       ├── glossaryFaq.ts             # Ícones p.16, Termos, Clarificações p.13, FAQ base PT/EN
│   │       ├── simulatedRound.ts          # 10 passos (Fases 1–5) João/Abgail/Denis + mini-desafios
│   │       └── index.ts                   # Exporta BASE_EDITION
│   ├── engine/
│   │   ├── combatSimulator.ts             # Cálculo de força + classificação/empates 3p/4p
│   │   ├── searchGlossary.ts              # Normalização PT/EN sem acento + filtros
│   │   ├── router.ts                      # Parse/build de rotas hash (#/consulta/..., #/rodada/...)
│   │   └── roundProgress.ts               # Persistência resiliente em localStorage
│   └── components/
│       ├── AppShell.tsx                   # Header, selo Jogo Base, nav Consulta/Rodada, bottom bar
│       ├── OverviewSection.tsx            # Módulo 1: Digital, 10 PV, 10 cartas iniciais
│       ├── CardAnatomySection.tsx         # Módulo 2: Lady Jéssica interativa + toggle Agente/Revelar
│       ├── BoardExplorerSection.tsx       # Módulo 3: Mapa 8 regiões + <dialog> zoom + 22 espaços + Trilha 0–6
│       ├── PhasesAndCombatSection.tsx     # Módulo 4: 5 Fases + Simulador interativo de Combate/Empates
│       ├── IntrigueAndLeadersSection.tsx  # Módulo 5: Intriga + Líderes + Anel do Sinete + Dicas
│       ├── GlossaryFaqSection.tsx         # Módulo 6: Busca bilíngue instantânea de Ícones/Termos/FAQ
│       └── SimulatedRoundView.tsx         # Modo Rodada Guiada: mesa viva + passos + mini-desafios
└── tests/
    ├── assets.test.ts
    ├── resolveGuideData.test.ts
    ├── baseDataIntegrity.test.ts
    ├── combatSimulator.test.ts
    ├── searchGlossary.test.ts
    ├── routerAndProgress.test.ts
    ├── appShell.test.tsx
    ├── consultationPart1.test.tsx
    ├── consultationPart2.test.tsx
    └── simulatedRound.test.tsx
```

---

### Task 1: Scaffolding do Projeto, Extração das Artes Oficiais e Harness de Testes

**Files:**
- Create: `/home/antigravity/duna-imperium-guia/package.json`
- Create: `/home/antigravity/duna-imperium-guia/vite.config.ts`
- Create: `/home/antigravity/duna-imperium-guia/tsconfig.json`
- Create: `/home/antigravity/duna-imperium-guia/index.html`
- Create: `/home/antigravity/duna-imperium-guia/scripts/extract_assets.py`
- Create: `/home/antigravity/duna-imperium-guia/public/assets/base/manifest.json` (gerado pelo script) + arquivos `.webp` otimizados
- Create: `/home/antigravity/duna-imperium-guia/docs/superpowers/specs/2026-12-25-duna-imperium-guia-design.md` (cópia do spec aprovado)
- Create: `/home/antigravity/duna-imperium-guia/docs/superpowers/plans/2026-12-25-duna-imperium-guia.md` (cópia deste plano)
- Test: `/home/antigravity/duna-imperium-guia/tests/assets.test.ts`

**Interfaces:**
- Produces: projeto Vite + React + TypeScript + Vitest configurado com `base: '/duna-imperium-guia/'`, helper `assetUrl(relativePath: string): string` (prefixado com `import.meta.env.BASE_URL`), e conjunto completo de artes oficiais otimizadas em `public/assets/base/` indexadas por `manifest.json`:
  - `hero-sandworm.webp` (p. 1 — capa do verme da areia)
  - `board-full.webp` (p. 2 — tabuleiro completo de alta resolução)
  - `card-lady-jessica.webp` (p. 8 — anatomia da carta)
  - `leader-duque-leto.webp` (p. 6 — Duque Leto Atreides + Anel do Sinete)
  - `conflict-arrakina-sitiada.webp` (p. 12 — Carta de Conflito *Arrakina Sitiada*)
  - `card-duna-planeta-deserto.webp`, `card-duncan-idaho.webp`, `card-iniciada-bene-gesserit.webp`, `card-reveal-trio.webp` (pp. 10–11 — cartas da rodada simulada)
  - `intrigue-trio.webp`, `intrigue-emboscada.webp` (pp. 7, 12 — cartas de Intriga)
  - `icon-imperador.webp`, `icon-guilda.webp`, `icon-bene-gesserit.webp`, `icon-fremen.webp`, `icon-landsraad.webp`, `icon-cidade.webp`, `icon-especiaria.webp` (pp. 2, 9 — os 7 ícones de Agente)
  - `alliance-tokens.webp`, `mentat-piece.webp`, `resources-trio.webp`, `starting-deck.webp` (pp. 3, 6, 16)

- [ ] **Step 1: Inicializar repositório git local e scaffolding Vite React-TS**
  - Executar `npx -y create-vite@latest --help` primeiro (conforme skill `web-app-development`), inicializar em `/home/antigravity/duna-imperium-guia` com template `react-ts`, instalar `vitest`, `jsdom`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event` e copiar spec/plano para `docs/superpowers/`.
  - Configurar `vite.config.ts` com `base: '/duna-imperium-guia/'` e bloco `test: { environment: 'jsdom', setupFiles: './tests/setup.ts' }`.
- [ ] **Step 2: Escrever o teste que falha exigindo o manifesto e todas as artes oficiais otimizadas**
  - Em `tests/assets.test.ts`: ler `public/assets/base/manifest.json` e verificar que todos os IDs obrigatórios existem em disco, têm extensão `.webp`, largura/altura válidas (`> 0`) e peso otimizado (`<= 450 KB` cada, e `hero-sandworm.webp` + `board-full.webp` presentes), além de garantir que nenhum `.pdf` exista dentro da árvore do repositório.
- [ ] **Step 3: Rodar o teste para confirmar que falha**
  - Run: `npm test -- tests/assets.test.ts`
  - Expected: FAIL (`manifest.json` ausente).
- [ ] **Step 4: Implementar `scripts/extract_assets.py` e extrair/inspecionar visualmente as artes do PDF da Galápagos**
  - Usar `uv run --with pymupdf --with pillow python3 scripts/extract_assets.py` lendo `/home/antigravity/upload/46cc6c68-8f1c-4e98-840b-e497b5fb3216/duna_imperium_manual_galapagos_208269-peu4wn.pdf`.
  - Renderizar/recortar com precisão cada arte oficial (inspecionando os recortes gerados com `view_file` para confirmar enquadramento limpo, sem cortes em texto/ícones), salvar em `.webp` otimizado e emitir `public/assets/base/manifest.json` com `width`, `height`, `bytes`.
  - Criar `src/utils/assetUrl.ts` com `export function assetUrl(path: string): string`.
- [ ] **Step 5: Rodar o teste e o build para confirmar que passam**
  - Run: `npm test -- tests/assets.test.ts && npm run build`
  - Expected: PASS (todos os assets presentes e leves; build sem erros).
- [ ] **Step 6: Commit**
  - `git add . && git commit -m "chore: scaffold vite app and extract official base game artworks"`

---

### Task 2: Contratos de Expansão Componível, Resolvedor Puro e Datasets Completos do Jogo Base

**Files:**
- Create: `src/data/types.ts`
- Create: `src/data/resolveGuideData.ts`
- Create: `src/data/registry.ts`
- Create: `src/data/editions/base/overview.ts`
- Create: `src/data/editions/base/cardAnatomy.ts`
- Create: `src/data/editions/base/boardAndFactions.ts`
- Create: `src/data/editions/base/phasesAndCombat.ts`
- Create: `src/data/editions/base/intrigueAndLeaders.ts`
- Create: `src/data/editions/base/glossaryFaq.ts`
- Create: `src/data/editions/base/simulatedRound.ts`
- Create: `src/data/editions/base/index.ts`
- Test: `tests/resolveGuideData.test.ts`
- Test: `tests/baseDataIntegrity.test.ts`

**Interfaces:**
- Produces:
  - Tipos em `src/data/types.ts`: `EditionId`, `ExpansionId`, `ConsultModuleId`, `AgentIconId`, `BoardRegionId`, `BoardSpace`, `BoardRegion`, `BoardSpacePatch`, `FactionData`, `CardHotspot`, `PhaseSummary`, `CombatUnitType`, `CombatPreset`, `LeaderEntry`, `IntrigueTypeInfo`, `StrategyTip`, `GlossaryCategory` (`'icon' | 'term' | 'faq'`), `GlossaryFaqItem` (com `titlePt`, `titleEn?`, `aliasesPt?`, `aliasesEn?`, `sourceId`), `SimulatedRoundStep` (com `tableSnapshot`, `challenge?`, `consultLink`), `BaseEditionData`, `ExpansionLayer`, `ResolvedGuideData`.
  - `resolveGuideData(base: BaseEditionData, activeExpansions: ExpansionLayer[]): ResolvedGuideData` em `src/data/resolveGuideData.ts`.
  - `BASE_EDITION: BaseEditionData` e `AVAILABLE_EXPANSIONS: readonly ExpansionLayer[]` (vazio `[]` agora) em `src/data/registry.ts`.

- [ ] **Step 1: Escrever os testes que falham (`resolveGuideData.test.ts` e `baseDataIntegrity.test.ts`)**
  - `resolveGuideData.test.ts` (Review Focus #5):
    - Dado `BASE_EDITION` + uma `ExpansionLayer` simulada (`id: 'rise-of-ix'`) que substitui `choam-vender-melange` via `replacesSpaceId`, adiciona 1 novo espaço, adiciona 1 FAQ com `sourceId: 'rise-of-ix'` e adiciona `combatUnitTypes: [{ id: 'dreadnought', labelPt: 'Encouraçado', labelEn: 'Dreadnought', strength: 3, countsAsTroopForPresence: true }]`:
      - verifica que o espaço antigo foi substituído na mesma região, o novo foi anexado, o FAQ novo carrega `sourceId: 'rise-of-ix'`, `combatUnitTypes` contém Tropas (`2`) + Encouraçado (`3`), e `BASE_EDITION` permanece 100% imutável (deep equal antes/depois).
  - `baseDataIntegrity.test.ts` (Review Focus #3):
    - Verifica exatamente **22 espaços** em `BASE_EDITION.boardSpaces` distribuídos como `2+2+2+2+5+2+4+3` nas **8 regiões**, todos com `namePt`, `nameEn`, `agentIcon`, `rewards`.
    - Verifica exatamente **4 Facções**, **7 hotspots A–G** em *Lady Jéssica*, **5 fases**, **4 critérios de desempate** na ordem exata (`Especiaria → Solari → Água → Tropas Guarnecidas`), **10 cartas** no baralho inicial, **4 Líderes de 1 ícone** recomendados, **3 tipos de Intriga** e **>= 25 entradas** de FAQ base + clarificações + **>= 20 ícones/termos**.
    - Verifica **0 vazamentos** de termos proibidos de expansão/solo (`rise of ix`, `ascensão de ix`, `armand ecaz`, `ilesa ecaz`, `yuna moritani`, `dreadnought`, `negociador`, `remessa`, `casa hagal`, `rival`, `solo`, `lixo em si`, `descartar pilha`) em todo o conteúdo serializado de `BASE_EDITION`.
    - Verifica que todo `image` referenciado nos datasets existe em `public/assets/base/manifest.json` e todo `consultLink` da Rodada Simulada aponta para um `ConsultModuleId` válido.
- [ ] **Step 2: Rodar os testes para confirmar que falham**
  - Run: `npm test -- tests/resolveGuideData.test.ts tests/baseDataIntegrity.test.ts`
  - Expected: FAIL (módulos ainda não existem).
- [ ] **Step 3: Implementar `src/data/types.ts`, `src/data/resolveGuideData.ts` e `src/data/registry.ts`**
  - `resolveGuideData` aplica `spacePatches` (`replacesSpaceId` / `removeSpaceIds` / `addsSpaces`), `addsRegions`, concatena listas aditivas marcadas com `sourceId`, e agrega `combatUnitTypes` sem mutar os objetos de entrada.
- [ ] **Step 4: Preencher todos os 7 arquivos de dados do jogo base em `src/data/editions/base/`**
  - Revisar cada número/custo/recompensa dos 22 espaços contra a arte extraída do tabuleiro (`board-full.webp`), padronizar 100% das entradas base do FAQ para a terminologia oficial da Galápagos com `titleEn`/`aliasesEn` para busca bilíngue do Digital, e estruturar os 10 passos completos da Rodada Simulada oficial (João, Abgail e Denis — Fases 1 a 5) com 5 mini-desafios interativos.
- [ ] **Step 5: Rodar os testes para confirmar que passam**
  - Run: `npm test -- tests/resolveGuideData.test.ts tests/baseDataIntegrity.test.ts`
  - Expected: PASS.
- [ ] **Step 6: Commit**
  - `git add src/data tests/resolveGuideData.test.ts tests/baseDataIntegrity.test.ts && git commit -m "feat: add composable expansion architecture and base game datasets"`

---

### Task 3: Motores Puros de Domínio (Simulador de Combate/Empates, Busca Bilíngue, Hash Router e Persistência Segura)

**Files:**
- Create: `src/engine/combatSimulator.ts`
- Create: `src/engine/searchGlossary.ts`
- Create: `src/engine/router.ts`
- Create: `src/engine/roundProgress.ts`
- Test: `tests/combatSimulator.test.ts`
- Test: `tests/searchGlossary.test.ts`
- Test: `tests/routerAndProgress.test.ts`

**Interfaces:**
- Consumes: `CombatUnitType`, `GlossaryFaqItem`, `GlossaryCategory` de `src/data/types.ts`.
- Produces:
  - `calculatePlayerStrength(input: PlayerCombatInput, unitTypes: readonly CombatUnitType[]): number` e `resolveCombat(players: readonly PlayerCombatInput[], playerCount: 3 | 4, unitTypes: readonly CombatUnitType[]): CombatResolutionResult` em `src/engine/combatSimulator.ts`.
  - `normalizeSearchText(text: string): string` e `filterGlossaryItems(items: readonly GlossaryFaqItem[], query: string, category: GlossaryCategory | 'all'): GlossaryFaqItem[]` em `src/engine/searchGlossary.ts`.
  - `AppRoute` (`{ mode: 'consulta'; module: ConsultModuleId } | { mode: 'rodada'; stepIndex: number }`), `parseHashRoute(hash: string, maxStepIndex: number): AppRoute` e `buildHashRoute(route: AppRoute): string` em `src/engine/router.ts`.
  - `RoundProgressState`, `loadRoundProgress(maxStepIndex: number, storage?: Pick<Storage, 'getItem'>): RoundProgressState`, `saveRoundProgress(state: RoundProgressState, storage?: Pick<Storage, 'setItem'>): void`, `clearRoundProgress(storage?: Pick<Storage, 'removeItem'>): void` em `src/engine/roundProgress.ts`.

- [ ] **Step 1: Escrever os testes que falham cobrindo todos os casos do Review Focus (#1, #2, #3, #4, #5)**
  - `combatSimulator.test.ts`:
    - `0` tropas + `5` espadas + `+4` Intriga → força `0`, `rewardTier: null` (Review Focus #1).
    - Caso oficial do manual (3 jogadores): Abgail `3 tropas + 0 espadas + 4 Intriga (Emboscada) = 10`, João `2 tropas + 4 espadas = 8`, Denis `0 tropas = 0` → Abgail `1º`, João `2º`, Denis `null` (sem 3º em 3p).
    - Empate no 1º lugar (3p): dois jogadores com `8` → nenhum vencedor (`winnerId: null`), ambos recebem `2º`, 3º jogador com `4` recebe `null`.
    - Empate no 1º lugar (4p): dois jogadores com `8`, um com `6`, um com `2` → empatados recebem `2º`, jogador de `6` recebe `3º`, jogador de `2` recebe `null` (Review Focus #2).
    - Empate no 2º lugar: em 3p ambos recebem `null`; em 4p ambos recebem `3º` (Review Focus #2).
    - Empate no 3º lugar (4p): ambos recebem `null`.
    - Intriga negativa (*Incidente Encenado*): força nunca fica menor que `0`.
    - Unidade extensível (mock `Dreadnought = 3`, `countsAsTroopForPresence: true`): `0 tropas + 1 Dreadnought + 2 espadas = 5` (Review Focus #5).
  - `searchGlossary.test.ts` (Review Focus #3):
    - `"persuasao"` encontra *Persuasão*; `"trash"` encontra *Excluir*; `"foldspace"` encontra *Dobra Espacial*; `"heighliner"` encontra *Paquete*; filtro por categoria (`'icon'`, `'term'`, `'faq'`) combina com busca; `"dreadnought"`, `"armand"`, `"hagal"` retornam `[]`.
  - `routerAndProgress.test.ts` (Review Focus #4):
    - `""`, `"#/consulta/invalido"`, `"#/desconhecido"` → `{ mode: 'consulta', module: 'inicio' }`.
    - `"#/rodada/999"`, `"#/rodada/-3"`, `"#/rodada/abc"` → clamp seguro dentro de `[0, maxStepIndex]`.
    - `loadRoundProgress` com JSON corrompido ou `storage.getItem` lançando `SecurityError` → retorna estado inicial limpo `{ stepIndex: 0, answeredChallenges: {} }` sem lançar erro.
- [ ] **Step 2: Rodar os testes para confirmar que falham**
  - Run: `npm test -- tests/combatSimulator.test.ts tests/searchGlossary.test.ts tests/routerAndProgress.test.ts`
  - Expected: FAIL.
- [ ] **Step 3: Implementar os 4 módulos puros em `src/engine/`**
- [ ] **Step 4: Rodar os testes para confirmar que passam**
  - Run: `npm test -- tests/combatSimulator.test.ts tests/searchGlossary.test.ts tests/routerAndProgress.test.ts`
  - Expected: PASS.
- [ ] **Step 5: Commit**
  - `git add src/engine tests/combatSimulator.test.ts tests/searchGlossary.test.ts tests/routerAndProgress.test.ts && git commit -m "feat: add combat simulator, bilingual search, hash router and safe progress storage"`

---

### Task 4: Sistema Visual Temático de Arrakis (Vanilla CSS) e AppShell Responsivo

**Files:**
- Modify: `index.html` (lang=`pt-BR`, título/meta SEO, preload Google Fonts `Cinzel` e `Plus Jakarta Sans`)
- Create: `src/styles/tokens.css`
- Create: `src/styles/global.css`
- Create: `src/styles/layout.css`
- Create: `src/components/AppShell.tsx`
- Modify: `src/main.tsx`
- Modify: `src/App.tsx` (estrutura inicial conectada ao hash router + `resolveGuideData`)
- Test: `tests/appShell.test.tsx`

**Interfaces:**
- Consumes: `AppRoute`, `ConsultModuleId` de `src/engine/router.ts`; `ExpansionLayer` de `src/data/types.ts`.
- Produces: `<AppShell route onNavigate activeExpansions availableExpansions onToggleExpansion children />` e sistema completo de tokens/classes CSS (`--bg-obsidian`, `--bg-dune-card`, `--text-parchment`, `--accent-spice`, `--accent-copper`, `--accent-ibad`, `--radius-*`, `--space-*`).

- [ ] **Step 1: Escrever o teste que falha (`tests/appShell.test.tsx`)**
  - Renderiza `AppShell` com `availableExpansions={[]}`: verifica alternador `Consulta` vs `Rodada Guiada` usando `<nav>` com `aria-current="page"` (sem `role="tablist"` para navegação de página), selo discreto `"Jogo Base"` (sem toggles vazios), e os 6 links de módulo no modo `Consulta`.
  - Renderiza `AppShell` com uma expansão simulada em `availableExpansions`: verifica que o seletor multi-toggle de expansão aparece automaticamente e aciona `onToggleExpansion`.
- [ ] **Step 2: Rodar o teste para confirmar que falha**
  - Run: `npm test -- tests/appShell.test.tsx`
  - Expected: FAIL.
- [ ] **Step 3: Implementar `index.html`, `src/styles/tokens.css`, `global.css`, `layout.css` e `src/components/AppShell.tsx`**
  - Seguir estritamente `modern-web-guidance` e `web-app-development`:
    - Paleta Arrakis de alto contraste (obsidiana quente `#120f0c`, areia queimada `#1d1712`, pergaminho `#f3e7d3`, especiaria âmbar `#d97724`, ouro imperial `#c8a256`, azul Ibad `#3b8ec4`; textura sutil por gradiente radial arenoso, sem grid lines, sem roxo de UI, sem borda neon, sem pílula pulsante).
    - Tipografia fluida com `clamp()` respeitando `max <= 2.5 * min`, `min-height: 100dvh`, alvos de toque `min-height: 44px; min-width: 44px`, barra de módulos em linha única horizontal com `scroll-snap-type: inline proximity` no mobile, e suporte a `prefers-reduced-motion`.
    - Estilos de `<dialog>` escopados a `dialog[open]` + `dialog:modal { overscroll-behavior: contain }` + `dialog::backdrop { overflow: hidden; overscroll-behavior: contain }`.
- [ ] **Step 4: Rodar os testes para confirmar que passam**
  - Run: `npm test -- tests/appShell.test.tsx`
  - Expected: PASS.
- [ ] **Step 5: Commit**
  - `git add index.html src/styles src/components/AppShell.tsx src/main.tsx src/App.tsx tests/appShell.test.tsx && git commit -m "feat: add Arrakis design system and responsive AppShell"`

---

### Task 5: Módulos de Consulta Parte 1 — Início no Digital, Anatomia Interativa da Carta e Explorador Híbrido do Tabuleiro & Facções

**Files:**
- Create: `src/components/OverviewSection.tsx`
- Create: `src/components/CardAnatomySection.tsx`
- Create: `src/components/BoardExplorerSection.tsx`
- Create: `src/components/BoardZoomDialog.tsx`
- Create: `src/styles/modules-part1.css`
- Test: `tests/consultationPart1.test.tsx`

**Interfaces:**
- Consumes: `ResolvedGuideData` (`overview`, `cardAnatomy`, `boardRegions`, `boardSpaces`, `factions`), `assetUrl`.
- Produces:
  - `<OverviewSection data onStartSimulatedRound onOpenModule />`
  - `<CardAnatomySection data />`
  - `<BoardExplorerSection regions spaces factions boardImage />`

- [ ] **Step 1: Escrever os testes que falham (`tests/consultationPart1.test.tsx`)**
  - `OverviewSection`: exibe imagem hero com `fetchpriority="high"` (sem `loading="lazy"`), objetivo `10 Pontos de Vitória`, lista das 10 cartas iniciais e botão que navega para a Rodada Simulada.
  - `CardAnatomySection`: exibe a arte de *Lady Jéssica*, os 7 hotspots `A`–`G` clicáveis atualizando a explicação em foco, e o alternador `Turno do Agente` vs `Turno de Revelar` destacando a caixa ativa (`aria-selected="true"` com indicador visual em forma + cor) e deixando explícito que a outra caixa é ignorada.
  - `BoardExplorerSection`:
    - Renderiza as 8 regiões clicáveis sobre o mapa do tabuleiro e exibe todos os 22 espaços por padrão.
    - Clicar na região `Fremen` ou no filtro `Espaços de Combate` filtra corretamente a lista (ex.: `Guerreiros Resistentes`, `Trajestiladores`; `Sietch Tabr` exibindo requisito `2+ Influência Fremen` e nome EN).
    - Botão `"Ampliar tabuleiro"` abre o `<dialog>` nativo (`showModal()`), exibe a imagem completa e fecha via botão Fechar.
    - Trilha de Influência interativa (0–6): avançar Jogador A para `2` mostra `+1 PV`; avançar para `4` concede bônus + Marcador de Aliança (`+1 PV`); avançar Jogador B para `5` transfere o Marcador de Aliança e o PV para B; recuar abaixo de `4` quando ninguém tem 4 devolve a Aliança ao tabuleiro.
- [ ] **Step 2: Rodar os testes para confirmar que falham**
  - Run: `npm test -- tests/consultationPart1.test.tsx`
  - Expected: FAIL.
- [ ] **Step 3: Implementar `OverviewSection`, `CardAnatomySection`, `BoardZoomDialog`, `BoardExplorerSection` e `modules-part1.css`**
  - Em `BoardZoomDialog`: usar `<dialog closedby="any" aria-labelledby="...">` sem `role="dialog"` nem `aria-modal`, com fallback `pointerdown`/`pointerup` quando `!('closedBy' in HTMLDialogElement.prototype)` e `<img fetchpriority="low" ...>` na imagem do modal.
- [ ] **Step 4: Rodar os testes para confirmar que passam**
  - Run: `npm test -- tests/consultationPart1.test.tsx`
  - Expected: PASS.
- [ ] **Step 5: Commit**
  - `git add src/components/OverviewSection.tsx src/components/CardAnatomySection.tsx src/components/BoardExplorerSection.tsx src/components/BoardZoomDialog.tsx src/styles/modules-part1.css tests/consultationPart1.test.tsx && git commit -m "feat: implement Overview, interactive Card Anatomy and hybrid Board/Factions explorer"`

---

### Task 6: Módulos de Consulta Parte 2 — 5 Fases & Simulador de Combate, Intriga/Líderes/Dicas e Busca Bilíngue de Ícones & FAQ

**Files:**
- Create: `src/components/PhasesAndCombatSection.tsx`
- Create: `src/components/IntrigueAndLeadersSection.tsx`
- Create: `src/components/GlossaryFaqSection.tsx`
- Create: `src/styles/modules-part2.css`
- Test: `tests/consultationPart2.test.tsx`

**Interfaces:**
- Consumes: `ResolvedGuideData` (`phases`, `tiebreakers`, `combatUnitTypes`, `combatPresets`, `intrigueTypes`, `leaders`, `strategyTips`, `glossaryFaq`), `resolveCombat`, `filterGlossaryItems`, `assetUrl`.
- Produces:
  - `<PhasesAndCombatSection data onStartSimulatedRound />`
  - `<IntrigueAndLeadersSection data />`
  - `<GlossaryFaqSection items />`

- [ ] **Step 1: Escrever os testes que falham (`tests/consultationPart2.test.tsx`)**
  - `PhasesAndCombatSection`: exibe as 5 fases e os 4 critérios de desempate; permite alternar `3 jogadores` vs `4 jogadores`, aplicar o preset `"Exemplo do Manual"` (Abgail 10 → 1º, João 8 → 2º, Denis 0 → sem prêmio) e o preset `"0 Tropas + 5 Espadas"` confirmando exibição explícita da regra `Força 0 (precisa de ao menos 1 tropa no Conflito)`.
  - `IntrigueAndLeadersSection`: exibe os 3 tipos de Intriga (*Trama*, *Combate*, *Fim de Jogo*) com artes reais, os 4 Líderes iniciais de 1 ícone recomendados, a explicação do *Anel do Sinete* com arte de *Duque Leto Atreides* e as Dicas Estratégicas oficiais.
  - `GlossaryFaqSection`: digitar `"foldspace"` encontra *Dobra Espacial*; digitar `"persuasao"` encontra *Persuasão*; clicar no filtro `FAQ & Pegadinhas` mostra apenas entradas de FAQ com nome EN visível quando aplicável; digitar um termo inexistente exibe estado vazio claro com botão `"Limpar busca"`.
- [ ] **Step 2: Rodar os testes para confirmar que falham**
  - Run: `npm test -- tests/consultationPart2.test.tsx`
  - Expected: FAIL.
- [ ] **Step 3: Implementar `PhasesAndCombatSection`, `IntrigueAndLeadersSection`, `GlossaryFaqSection` e `modules-part2.css`**
- [ ] **Step 4: Rodar os testes para confirmar que passam**
  - Run: `npm test -- tests/consultationPart2.test.tsx`
  - Expected: PASS.
- [ ] **Step 5: Commit**
  - `git add src/components/PhasesAndCombatSection.tsx src/components/IntrigueAndLeadersSection.tsx src/components/GlossaryFaqSection.tsx src/styles/modules-part2.css tests/consultationPart2.test.tsx && git commit -m "feat: implement Phases & Combat simulator, Intrigue/Leaders and bilingual FAQ search"`

---

### Task 7: Modo Rodada Simulada Explicativa ("Aprender na Prática") e Integração Final no `App.tsx`

**Files:**
- Create: `src/components/SimulatedRoundView.tsx`
- Create: `src/styles/simulated-round.css`
- Modify: `src/App.tsx` (conectar todos os 6 módulos da Consulta + Rodada Simulada + persistência de progresso + deep-linking bidirecional)
- Test: `tests/simulatedRound.test.tsx`

**Interfaces:**
- Consumes: `ResolvedGuideData` (`simulatedRound`), `loadRoundProgress`, `saveRoundProgress`, `clearRoundProgress`, `assetUrl`.
- Produces: `<SimulatedRoundView steps initialStepIndex onStepChange onOpenConsultModule />`.

- [ ] **Step 1: Escrever os testes que falham (`tests/simulatedRound.test.tsx`)**
  - Renderiza o passo 1 (Fase 1 — *Arrakina Sitiada* + 5 cartas na mão), navega por `Próximo passo` e `Passo anterior`, atualiza o painel vivo da mesa (tropas na guarnição vs. Conflito, força de João/Abgail/Denis, especiaria nos Fabricantes).
  - Em um passo com mini-desafio (ex.: Turno do João na *Bacia Imperial* ou Turno do Denis em *Convocar Tropas*), clicar numa resposta errada exibe feedback explicativo construtivo sem travar o avanço, e clicar na resposta certa marca como compreendido e salva via `saveRoundProgress`.
  - Clicar em `"Ver regra completa"` aciona `onOpenConsultModule` com o módulo exato do passo.
  - Clicar em `"Reiniciar rodada"` chama `clearRoundProgress` e retorna ao passo 1.
- [ ] **Step 2: Rodar os testes para confirmar que falham**
  - Run: `npm test -- tests/simulatedRound.test.tsx`
  - Expected: FAIL.
- [ ] **Step 3: Implementar `SimulatedRoundView.tsx`, `simulated-round.css` e finalizar `src/App.tsx`**
- [ ] **Step 4: Rodar toda a suíte de testes e o build de produção**
  - Run: `npm test && npm run build`
  - Expected: PASS (0 falhas, build limpo em `dist/`).
- [ ] **Step 5: Commit**
  - `git add src/components/SimulatedRoundView.tsx src/styles/simulated-round.css src/App.tsx tests/simulatedRound.test.tsx && git commit -m "feat: implement interactive Simulated Round walkthrough and wire full app"`

---

### Task 8: QA Visual Responsivo (Mobile 375px + Desktop 1280px), Repositório GitHub e Deploy no GitHub Pages

**Files:**
- Create: `.github/workflows/deploy.yml`
- Create: `README.md` (documentando como atualizar dados e adicionar futuras expansões em `src/data/expansions/` + link ao vivo)
- Modify: qualquer ajuste fino de CSS/layout descoberto na auditoria visual real no navegador

**Interfaces:**
- Produces: repositório público `Thiagoajorge/duna-imperium-guia` publicado e verificado ao vivo em `https://thiagoajorge.github.io/duna-imperium-guia/`.

- [ ] **Step 1: Adicionar `.github/workflows/deploy.yml` e `README.md`**
  - Workflow oficial com `actions/checkout@v4`, `actions/setup-node@v4`, `npm ci`, `npm test`, `npm run build`, `actions/configure-pages@v5`, `actions/upload-pages-artifact@v3` (`path: dist`) e `actions/deploy-pages@v4` em `push` para `main`.
- [ ] **Step 2: Executar verificação visual real via servidor Vite preview + subagente `browser`**
  - Subir `npm run preview -- --port 4173` como daemon, inspecionar no subagente `browser` tanto em viewport mobile (`375×812`) quanto desktop (`1280×800`):
    - Hero + artes carregando sem imagens quebradas (`naturalWidth > 0`) e zero erros no console.
    - Zero overflow horizontal (`scrollWidth <= innerWidth`).
    - Testar clique na Anatomia da Carta (*Agente* vs *Revelar*), filtro do Tabuleiro + abertura/fechamento do `<dialog>` de zoom, Trilha de Influência, Simulador de Combate (preset 0 tropas e empates), busca bilíngue (`"foldspace"`), e avanço + mini-desafio na Rodada Simulada.
  - Corrigir imediatamente qualquer problema visual ou de usabilidade encontrado e revalidar testes + build.
- [ ] **Step 3: Criar repositório público no GitHub, configurar GitHub Pages (source: workflow) e fazer push**
  - Usar `gh repo create Thiagoajorge/duna-imperium-guia --public --source=. --remote=origin --push` e habilitar Pages via `gh api -X POST repos/Thiagoajorge/duna-imperium-guia/pages -f build_type=workflow`.
- [ ] **Step 4: Acompanhar o workflow de deploy até `success` e validar o link ao vivo**
  - Run: `gh run watch` (ou `gh run list --limit 1`) até concluir com sucesso e confirmar resposta HTTP 200 na URL `https://thiagoajorge.github.io/duna-imperium-guia/`.
  - Encerrar o daemon local do preview ao final e rodar `npm test && npm run build` como verificação final limpa.

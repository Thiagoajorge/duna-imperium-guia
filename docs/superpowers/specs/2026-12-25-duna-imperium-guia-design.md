# Design do Guia Interativo de Duna: Imperium (Jogo Base)

- **Data:** 2026-12-25
- **Idioma do produto:** Português do Brasil (PT-BR — terminologia oficial da Galápagos), com nomes originais em inglês indexados na busca e exibidos quando útil para jogadores do *Duna: Imperium Digital*
- **Escopo atual:** Duna: Imperium (Jogo Base), arquitetado com camadas componíveis para receber expansões futuras (*Ascensão de Ix*, *Imortalidade*, etc.)
- **Entrega alvo:** Site estático publicado no GitHub Pages (`Thiagoajorge`)

---

## 1. Intenção e Porquê

Pessoas que nunca jogaram *Duna: Imperium* costumam se perder ao entrar nas primeiras partidas do **Duna: Imperium Digital** — o aplicativo automatiza a preparação física, o embaralhamento e o banco de recursos, mas não deixa óbvias de cara as regras que definem boas decisões: a diferença entre **Turno do Agente** e **Turno de Revelar**, por que só uma caixa da carta ativa por vez, como funciona o envio de tropas em espaços de Combate, a regra de "0 tropas = 0 força", os empates no Conflito e os caminhos até 10 Pontos de Vitória.

Este projeto entrega um **guia interativo, responsivo (mobile-first) e temático** — usando as artes ilustradas oficiais extraídas do manual da Galápagos — para que amigos aprendam no celular antes de jogar juntos e tenham uma referência rápida sempre à mão no mesmo link, fácil de atualizar quando expansões forem adicionadas no futuro.

---

## 2. Objetivos, Não-Objetivos e Anti-Objetivos

### Objetivos (Goals)
1. **Dois modos integrados e conectados** (alternáveis por navegação fixa confortável no polegar em telas móveis e barra/sidebar clara no desktop):
   - **Modo Consulta Interativa** (6 módulos temáticos acessíveis em qualquer ordem):
     1. **Começando no Digital & Objetivo (10 PV):** breve ambientação temática, caminhos de pontuação até 10 PV e resumo enxuto de *"com o que você já começa na tela"* no jogo digital (baralho inicial de 10 cartas nomeadas, 2 Agentes + 3º Espadachim destravável, 1 Água, 3 tropas na guarnição, marcador de Pontos no 0 em 3 jogadores ou no 1 em 4 jogadores).
     2. **Anatomia da Carta Interativa:** exibe a arte real da carta *Lady Jéssica* (manual p. 8) com pontos clicáveis (A–G: Nome, Facção, Ícones de Agente, Caixa do Agente, Caixa de Revelar, Custo em Persuasão, Efeito ao Adquirir) e um alternador interativo **"Jogar no Turno do Agente" vs. "Guardar para o Turno de Revelar"** destacando qual caixa ativa e qual é ignorada, mais explicação visual de deck-building (compra vai para o descarte, Persuasão não acumula entre rodadas, exclusão de cartas).
     3. **Tabuleiro, 4 Facções e Recursos (Explorador Híbrido Mobile-First):**
        - **Mapa Visual de Regiões Clicáveis** sobre a arte oficial extraída do tabuleiro da Galápagos, dividido em **8 regiões amplas** (Imperador, Guilda Espacial, Bene Gesserit, Fremen, Landsraad, CHOAM, Cidades de Duna, Deserto/Fabricantes — com áreas de toque confortáveis ≥44px no celular e navegação por teclado), acompanhado de botão para abrir o **tabuleiro completo em zoom/tela cheia**.
        - **Diretório Filtrável dos 22 Espaços do Jogo Base** sincronizado com o mapa (filtros por Região, pelos 7 Ícones de Agente, `Espaços de Combate`, `Controle` e `Fabricante`), trazendo para cada espaço: nome PT-BR (+ equivalente EN para o Digital), ícone de Agente, custo/requisito (ex.: *Sietch Tabr* requer 2+ Fremen), recompensas, regras de Combate/Controle/Fabricante.
          - *Imperador (2):* Conspirar, Riqueza
          - *Guilda Espacial (2):* Paquete, Dobra Espacial
          - *Bene Gesserit (2):* Reprodução Seletiva, Segredos
          - *Fremen (2):* Guerreiros Resistentes, Trajestiladores
          - *Conselho do Landsraad (5):* Alto Conselho, Salão da Oratória, Mentat, Convocar Tropas, Espadachim
          - *CHOAM (2):* Vender Melange, Contrato Seguro
          - *Cidades de Duna (4):* Arrakina, Cartago, Estação de Pesquisa, Sietch Tabr
          - *Deserto / Fabricantes (3):* A Grande Chã, Bacia Hagga, Bacia Imperial
        - **Trilha de Influência Interativa (0 a 6):** permite avançar/recuar jogadores nas 4 Facções para visualizar na hora o +1 PV em 2 de Influência, o bônus permanente + Marcador de Aliança (+1 PV) em 4 de Influência e a transferência ou perda da Aliança ao ser ultrapassado ou cair para ≤3.
     4. **As 5 Fases & Simulador de Combate:** linha do tempo escaneável das 5 fases (1. Começo da Rodada, 2. Turnos do Jogador, 3. Combate, 4. Fabricantes, 5. Chamar / Fim de Jogo e critérios de desempate: Especiaria → Solari → Água → Tropas Guarnecidas) acompanhada de um **Simulador interativo de Combate e Empates** onde o leitor altera nº de jogadores (3 ou 4), tropas no Conflito (×2), espadas reveladas (×1) e bônus de Intriga de Combate para ver imediatamente o cálculo de força (incluindo a trava de 0 tropas = 0 força), quem leva 1ª, 2ª e 3ª recompensas e como empates derrubam os empatados para a recompensa seguinte.
     5. **Intriga, Líderes & Dicas Estratégicas:** os 3 tipos de Cartas de Intriga (*Trama*, *Combate*, *Fim de Jogo*) ilustrados com cartas reais do manual (*Contratação Calculada*, *Emboscada*, *Monopolize o Mercado*); guia dos **4 Líderes recomendados para a primeira partida** (1 ícone de complexidade: *Paul Atreides*, *Glossu "A Fera" Rabban*, *Conde Memnon Thorvald* e *Conde Ilban Richese*) + explicação das duas habilidades do Líder e do *Anel do Sinete* (com a arte real de *Duque Leto Atreides* + *Anel do Sinete* do manual) e notas oficiais do manual/FAQ (*Paul Atreides*, *Conde Ilban Richese*, *Condessa Ariana Thorvald*, *Helena Richese*, *Barão Vladimir Harkonnen*); além das Dicas Estratégicas oficiais (manual p. 14).
     6. **Ícones, Termos & FAQ Base (Busca Bilíngue PT/EN):** campo de busca instantânea (aceitando termos em português e inglês) + filtros rápidos (`Todos`, `Ícones`, `Termos`, `FAQ & Pegadinhas`) reunindo o verso oficial de ícones/termos (manual p. 16), as Clarificações (manual p. 13) e **todas as entradas do jogo base** do FAQ oficial traduzido (com tradução revisada para a terminologia Galápagos + nome original em inglês visível quando ajuda a localizar no cliente Digital).
   - **Modo Rodada Simulada Explicativa ("Aprender na Prática"):**
     - Percorre uma rodada completa (Fases 1 a 5), baseada fielmente no exemplo oficial do manual da Galápagos com 3 jogadores (**João**, **Abgail** e **Denis**):
       - **Fase 1 (Começo da Rodada):** revela a Carta de Conflito *Arrakina Sitiada* (1º: 1 PV + Controle de Arrakina; 2º: 4 Solari; 3º: 2 Solari — inativo em 3 jogadores) e cada jogador compra 5 cartas.
       - **Fase 2 — Turnos do Agente:**
         - *João* joga *Duna, o Planeta Deserto* → *Bacia Imperial* (Combate + Fabricante), coleta especiaria e envia 2 tropas da guarnição (limite máximo de 2 da guarnição).
         - *Abgail* joga *Duncan Idaho* → *Cartago* (Combate), dispara o bônus de Controle do João (+1 Solari), recruta 1 tropa + compra Intriga do espaço, paga 1 Água pela seta de *Duncan Idaho* para recrutar +1 tropa e comprar 1 carta, e envia as 2 recém-recrutadas + 1 da guarnição = 3 tropas ao Conflito.
         - *Denis* joga *Iniciada Bene Gesserit* → *Convocar Tropas* (paga 4 Solari), compra 1 carta e recruta 4 tropas, que vão **todas para a guarnição** porque *Convocar Tropas* não é espaço de Combate.
       - **Fase 2 — Turno de Revelar:** *João* revela *Espião Imperial*, *Tóptero do Contrabandista* (+1 especiaria) e *Stilgar*; soma 4 de Persuasão, compra *Viagem Espacial* (custo 3) direto para o descarte (perdendo o 1 restante), repõe a Linha Imperial, calcula sua força (2 tropas × 2 + 1 espada + 3 espadas = 8) e limpa as cartas para o descarte. *(Resumo após Abgail e Denis revelarem: Abgail entra no Combate com 6 de força, Denis com 0).*
       - **Fase 3 (Combate):** ordem de Intriga começando pelo Primeiro Jogador (João passa com 8 → Abgail joga *Emboscada* [+4 → 10] → Denis tem 0 tropas e não participa → João tem nova chance mesmo após ter passado, mas não tem Intriga e passa → Abgail passa → todos passaram consecutivamente). Resolução: Abgail vence (1 PV + Controle de Arrakina), João leva 4 Solari, Denis nada. Todas as tropas do Conflito retornam ao **estoque** (não à guarnição) e marcadores voltam a 0.
       - **Fase 4 (Fabricantes):** *Bacia Imperial* tem Agente (não ganha bônus); *A Grande Chã* e *Bacia Hagga* estão vazias (+1 especiaria acumulada em cada).
       - **Fase 5 (Chamar):** checa condição de fim (10 PV ou Baralho de Conflito vazio), devolve Mentat e Agentes, passa o marcador de Primeiro Jogador em sentido horário para Abgail.
     - Em pontos-chave da simulação, inclui **mini-desafios interativos de compreensão** (quantas tropas podem ir ao Conflito, destino das tropas de Denis, para onde vai a carta comprada, nova chance de Intriga após passar, retorno das tropas ao estoque) com feedback imediato, painel compacto de estado da mesa e botão **"Ver regra completa"** levando direto à seção correspondente no Modo Consulta.
2. **Visual temático autêntico e otimizado para celular:** estética inspirada em *Arrakis* utilizando artes oficiais reais extraídas do manual da Galápagos (capa do verme da areia, tabuleiro, cartas, líderes, ícones de facções e recursos), otimizadas para carregamento rápido no 4G.
3. **Arquitetura de expansões componíveis (camadas sobre o jogo base):**
   - `src/data/editions/base/` define o conjunto obrigatório do jogo base.
   - Expansões futuras (*Ascensão de Ix*, *Imortalidade*, etc.) entram como **camadas componíveis (overlays)** em `src/data/expansions/<id>/`, ativáveis simultaneamente sobre o base (ex.: Base + Ix + Imortalidade), com contrato declarativo em `src/data/types.ts`:
     - Patches declarativos de tabuleiro (`replacesSpaceId`, `addsSpaces`, `addsRegions`) — ex.: *Ascensão de Ix* substitui CHOAM sem duplicar o resto do tabuleiro.
     - Listas aditivas com selo de origem (`sourceId: 'base' | ExpansionId`) para Ícones, Termos, FAQ, Líderes e Dicas, mescladas por uma função pura `resolveGuideData(activeExpansions)`.
     - Esquema extensível de unidades/modificadores no Simulador de Combate (`combatUnitTypes`: Tropas = 2 no base; futuro *Dreadnought* = 3 via camada de expansão sem reescrever o simulador).
   - Enquanto não houver expansões registradas, o cabeçalho exibe apenas um selo discreto *"Jogo Base"*; assim que novas expansões forem registradas no `registry.ts`, um seletor multi-toggle é habilitado automaticamente.
4. **Publicação ao vivo e fácil de compartilhar:** hospedado gratuitamente no **GitHub Pages** com deploy automático via GitHub Actions a cada push na branch principal.

### Não-Objetivos (Non-Goals)
- **Expansões agora:** nada de *Ascensão de Ix*, *Imortalidade* ou *Uprising* nesta versão (entradas de *Ascensão de Ix* presentes no PDF do FAQ são filtradas e excluídas).
- **Modo Solo / 2 jogadores (Casa Hagal):** excluído desta versão (foco em amigos jogando partidas multiplayer de 3–4 jogadores).
- **Motor completo de partida jogável contra IA:** a Rodada Simulada é guiada e didática, não um clone jogável do jogo.
- **Montagem física de caixa:** não incluir instruções manuais de separar pilhas físicas de Conflito I/II/III ou distribuir peças na mesa.
- **Backend, contas ou banco de dados:** aplicação 100% estática.

### Anti-Objetivos (o que faria o guia falhar mesmo funcionando)
- **Parede de texto copiada do PDF:** blocos densos sem escaneabilidade cansam em segundos no celular.
- **Erros de regra ou tradução quebrada:** manter traduções literais ruins do FAQ ("lixo em si", "descartar pilha", "cartão") ou imprecisões do guia comunitário (embaralhar descarte toda rodada ou sortear primeiro jogador toda rodada).
- **Peso excessivo ou baixo contraste no celular:** imagens pesadas sem compressão ou textos ilegíveis sobre artes de fundo.
- **Conteúdo acoplado no JSX:** misturar dados das regras nos componentes travaria a adição futura de expansões.

---

## 3. Restrições e Política de Fontes de Verdade

### Hierarquia das fontes anexadas e política de conteúdo (decidida pelo usuário)
1. **Autoridade máxima (regras, exemplos, artes e terminologia PT-BR):** [duna_imperium_manual_galapagos_208269-peu4wn.pdf](file:///home/antigravity/upload/46cc6c68-8f1c-4e98-840b-e497b5fb3216/duna_imperium_manual_galapagos_208269-peu4wn.pdf) (Manual oficial Galápagos, 16 páginas).
2. **22 espaços do tabuleiro:** redigidos fielmente a partir dos ícones/textos oficiais visíveis no tabuleiro do manual da Galápagos (pp. 2, 4–5, 7, 9–10, 14) combinados ao Guia de Ícones oficial (p. 16) e às regras canônicas do jogo base.
3. **FAQ do jogo base + suporte bilíngue PT/EN para o Digital:** [duna_imperium_faq_oficial_traduzido_pt_br_266939-0etlk5.pdf](file:///home/antigravity/upload/46cc6c68-8f1c-4e98-840b-e497b5fb3216/duna_imperium_faq_oficial_traduzido_pt_br_266939-0etlk5.pdf) — incluir **todas** as entradas do jogo base (errata *Missionaria Protectiva* + todas as regras e cartas do base), reescritas com a terminologia limpa da Galápagos e **exibindo também o nome original em inglês** (e indexando ambos os idiomas na busca) para as cartas e termos-chave, ajudando quem joga o *Duna: Imperium Digital*. Excluir integralmente itens de *Ascensão de Ix* (*Arquiduque Armand Ecaz*, *Ilesa Ecaz*, *"Princesa" Yuna Moritani*, peças tecnológicas, *Negociador*, *Dreadnought*, *Trilha de Remessa*, *Sort Through the Chaos*) e *Jogo Solo / Casa Hagal / Rivais*.
4. **Referência de tom didático:** [duna_imperium_manual_explicado_guia_314853-abtp22.pdf](file:///home/antigravity/upload/46cc6c68-8f1c-4e98-840b-e497b5fb3216/duna_imperium_manual_explicado_guia_314853-abtp22.pdf) — aproveitar a didática direta, sempre corrigindo divergências face ao manual oficial (primeiro jogador sorteado apenas no início da partida; descarte só reembaralhado quando o baralho acaba ao tentar comprar carta; compra de 5 cartas na Fase 1).

### Terminologia oficial obrigatória (Galápagos PT-BR)
Usar consistentemente: *Especiaria* (`Spice`), *Solari*, *Água* (`Water`), *Persuasão* (`Persuasion`), *Excluir* (`Trash` — nunca "lixo"), *Pilha de Descarte*, *Baralho*, *Guarnição* (`Garrison`), *Estoque* (`Supply`), *Conflito* (`Conflict`), *Trilha de Influência*, *Marcador de Aliança*, *Marcador de Controle*, *Dobra Espacial* (`Foldspace`), *Elo com Arrakis* (`Arrakis Liaison`), *A Especiaria Deve Fluir* (`The Spice Must Flow`), *Anel do Sinete* (`Signet Ring`), *Alto Conselho* (`High Council`), *Espadachim* (`Swordmaster`), *Mentat*, *A Grande Chã* (`The Great Flat`), *Bacia Hagga* (`Hagga Basin`), *Bacia Imperial* (`Imperial Basin`), *Arrakina* (`Arrakeen`), *Cartago* (`Carthag`), *Estação de Pesquisa* (`Research Station`), *Sietch Tabr*, *Paquete* (`Heighliner`), *Guerreiros Resistentes* (`Hardy Warriors`), *Trajestiladores* (`Stillsuits`), *Monopolize o Mercado* (`Corner the Market`).

### Restrições técnicas e de publicação
- **GitHub Pages (repositório público):** build estático em `dist/` publicado via GitHub Actions (`actions/deploy-pages`), com `base` do Vite configurado para o subpath do repositório e roteamento via URL hash (`#/consulta/...`, `#/rodada/...`) para evitar erros 404 ao recarregar ou compartilhar links diretos.
- **PDFs originais fora do repositório público:** extrair apenas as ilustrações curadas e otimizadas (WebP/PNG leves) para `public/assets/base/`; não commitar os PDFs originais no repositório público.
- **Mobile-first e acessibilidade:** layout testado em 375px+ (celular) e 1280px+ (desktop), sem overflow horizontal, áreas clicáveis ≥44px, contraste AA em textos, suporte a teclado e `alt` descritivos nas artes.

---

## 4. Abordagens Consideradas

1. **App Web Modular (React + Vite + TypeScript) com camadas componíveis por edição + GitHub Pages — *Escolhida pelo usuário***
   - Separa interface de dados (`src/data/editions/base/` + futuras camadas `src/data/expansions/`), mantém artes otimizadas em `public/assets/` e entrega um único link público no GitHub Pages atualizado automaticamente.
   - *Trade-off:* usa etapa de build automatizada no GitHub Actions, mas garante manutenção limpa e interações ricas sem fragilidade.
2. **Site Estático em HTML + CSS + JS puro (sem framework) — *Descartada***
   - Evitaria build, mas gerenciar manualmente múltiplos estados interativos e overlays de expansões futuras no DOM puro seria mais propenso a bugs.
3. **Arquivo HTML único autossuficiente — *Descartada***
   - Embutir dezenas de artes oficiais deixaria o arquivo pesado para mandar no WhatsApp, exigiria reenvio a cada atualização e dificultaria expandir.

---

## 5. Decisões Fechadas, Nossas Escolhas e Espaço do Construtor

### Decidido diretamente pelo usuário
- Público-alvo: iniciantes totais preparando-se para jogar **Duna: Imperium Digital** com amigos.
- Escopo atual: **apenas jogo base**, preparado para futuras expansões.
- Experiência: mistura de **Consulta Interativa** + **Rodada Simulada Explicativa**.
- Visual: **temático**, aproveitando as artes ilustradas dos arquivos enviados, responsivo e otimizado para celular.
- Política de conteúdo: cobrir os 22 espaços do tabuleiro + todas as entradas base do FAQ com nomes traduzidos limpos **e** nomes originais em inglês (indexados na busca) para ajudar quem joga o Digital.
- Arquitetura e entrega: **Opção 1 (React + Vite + TypeScript modular)** publicado no **GitHub Pages**.

### Escolhas definidas por mim (para você conferir na leitura)
1. **Expansões como camadas componíveis (overlays):** modelar futuras expansões (*Ascensão de Ix*, *Imortalidade*) como camadas acumuláveis sobre `base` (patches declarativos de espaços/regras, FAQ/ícones com tag de origem e simulador de combate extensível), refletindo como o jogo real e o Digital combinam expansões.
2. **Explorador do Tabuleiro Híbrido (Mobile-First):** usar **8 regiões clicáveis amplas** sobre a arte oficial do tabuleiro + **botão de zoom em tela cheia** + **diretório filtrável dos 22 espaços** sincronizado, em vez de 22 botões minúsculos espremidos numa tela de celular (garantindo alvos de toque ≥44px e manutenção declarativa para expansões).
3. **Repositório e URL do GitHub Pages:** criar o repositório público `Thiagoajorge/duna-imperium-guia` (público é exigido pelo GitHub Pages gratuito), gerando a URL `https://thiagoajorge.github.io/duna-imperium-guia/`.
4. **Links diretos (hash) + retomada local:** rotas via hash (`#/consulta/combate`, `#/rodada/4`) para compartilhar seções específicas sem erro 404, e salvamento leve no `localStorage` apenas do progresso na Rodada Simulada (com botão "Reiniciar").
5. **Líderes iniciais sem inventar texto não documentado:** apresentar os 4 Líderes de 1 ícone recomendados pelo manual (*Paul Atreides*, *Glossu "A Fera" Rabban*, *Conde Memnon Thorvald*, *Conde Ilban Richese*), usar a carta oficial ilustrada do *Duque Leto Atreides* + *Anel do Sinete* para explicar a anatomia do Líder, e incluir as notas oficiais documentadas no manual/FAQ (sem inventar textos de habilidades ausentes nos PDFs).
6. **PDFs fora do repositório:** salvar no repositório apenas as artes recortadas e otimizadas em `public/assets/base/`, mantendo o repositório leve.

### Deixado a cargo do construtor
- Escolha da biblioteca/método de estilização (CSS moderno com tokens ou Tailwind CSS), tipografia e paleta exata inspirada em Duna (noite de Arrakis, areia dourada, especiaria âmbar, azul Fremen).
- Layout fino dos cartões, micro-animações, transições entre passos da Rodada Simulada e formato exato da barra de navegação mobile.
- Organização interna dos componentes React (`src/components/...`) e suíte de testes automatizados (motor do Simulador de Combate/Empates, busca bilíngue de FAQ/ícones, resolvedor de camadas de expansão e integridade dos 22 espaços).
- Script local de extração/otimização das artes do PDF da Galápagos e verificação visual real em viewports mobile (375×812) e desktop (1280×800).

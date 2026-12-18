# Design — VidaPet (prévia demonstrativa LaCode)

Documento de apoio ao projeto: direção visual, tokens, decisões de interface, acessibilidade e
proveniência dos arquivos. O contexto de produto está em `PRODUCT.md`.

## 1. Direção

- **Personalidade:** acolhedora e premium, com o bordô como cor dominante e a turquesa usada como
  acento pontual (selo 24h, detalhe do título, foco em fundos escuros). Nada de azul clínico frio.
- **Hero (direção fixada pelo briefing, inspirada em voldogfood.com):** cartão bordô de cantos amplos
  com margem fina; navegação dentro do cartão; selo "Aberto 24h"; título em três linhas; palavra
  gigante `VIDAPET` em creme (≈85% da largura do cartão, atrás do animal); cão ou gato recortado no
  centro, com a cabeça invadindo a faixa da palavra e o corpo cortado pela borda inferior; rabiscos
  SVG redesenhados ladeando a cabeça; CTA de emergência em pílula no canto inferior esquerdo e
  alternador cão/gato no canto inferior direito. No estado gato, o fundo faz cross-fade para
  petróleo fechado e o gato entra no lugar do cão.
- **Ritmo da página:** hero → barra de agendamento rápido (pílula sobreposta à base do cartão) →
  serviços em bento → faixa bordô de agendamento em etapas → emergência em 3 passos + cartão de
  endereço → faixa creme de estrutura → equipe → depoimentos → localização/mapa/FAQ → CTA final →
  rodapé bordô escuro.
- **Painel (`painel.html`):** produto separado, com sidebar bordô, topbar, KPIs, agenda do dia em
  tabela (que vira cartões no celular), fila de emergência por prioridade e lembretes de vacina.
  Dados 100% fictícios e rotulados como prévia.

## 2. Tokens

Definidos em `:root` no início de `styles.css`.

| Token | Valor | Uso |
| --- | --- | --- |
| `--bordeaux` | `#71161F` | cor dominante; botões primários; títulos de destaque |
| `--bordeaux-deep` | `#4B0E15` | fundos escuros, texto sobre creme |
| `--bordeaux-dark` | `#52101A` | gradiente da faixa de agendamento |
| `--bordeaux-soft` | `#9A2531` | palavras destacadas em títulos sobre fundo claro (6,9:1) |
| `--cream` | `#F2E4C9` | texto sobre bordô/petróleo, superfícies de contraste |
| `--cream-band` | `#F0E2C9` | faixa de estrutura |
| `--bg` | `#F7F0E3` | fundo do site |
| `--paper` | `#FFFDF9` | cartões |
| `--turquoise` | `#19B8C6` | acento pontual; texto escuro por cima |
| `--turquoise-ink` | `#08272B` | texto sobre turquesa (6,0:1+) |
| `--turquoise-deep` | `#0B7C87` | progresso do wizard, ícones |
| `--petrol` / `--petrol-deep` | `#0B4F58` / `#083B44` | estado gato do hero; acento de equipe |
| `--greige` | `#C9BFB1` | apoio em ilustrações e superfícies |
| `--stone` | `#6F7378` | referência da paleta; texto pequeno usa `--muted` |
| `--ink` / `--ink-soft` / `--muted` | `#2B1B1D` / `#5E5458` / `#6B625D` | texto |

Pares de contraste conferidos (WCAG):

- creme `#F2E4C9` sobre bordô `#71161F`: 9,1:1; sobre `#4B0E15`: 12,2:1; sobre petróleo `#0B4F58`: 7,35:1.
- turquesa `#19B8C6` sobre bordô `#71161F`: 4,74:1 (usado em texto grande do título e do CTA final);
  texto escuro `#08272B` sobre turquesa: 8,0:1.
- `--ink-soft` `#5E5458` sobre `#F7F0E3`: 6,4:1 e sobre `#FFFDF9`: 7,2:1; `--muted` `#6B625D` sobre `#FFFDF9`: 5,9:1.
- Cinza pedra `#6F7378` não é usado em texto pequeno (sobre `#FAF5EB` ficaria em 4,39:1).
- Pílulas de status do painel: `#0A5660` sobre `#DDF3F4` (7,2:1), `#7A4B00` sobre `#FBF1DC` (6,6:1),
  `#8A1420` sobre `#FBE3E1` (7,8:1), creme sobre `#71161F` (9,1:1).

Tipografia:

- **Títulos:** Baloo 2 variável (400–800), auto-hospedada em `assets/fonts/` (subset latin + latin-ext).
- **Texto:** Manrope variável (200–800), mesmos subsets.
- Escala fluida com `clamp()`; palavra do hero dimensionada em `cqw` (unidade de container) para
  escalar junto com o cartão.

Forma e movimento:

- Raios generosos (1–3,25rem) para cartões e faixas; pílulas para ações e alternadores.
- Sombras longas e suaves, tingidas de bordô, em vez de contornos duros.
- `--ease-out: cubic-bezier(.16, 1, .3, 1)` para reveals e entradas; transições curtas em hovers.
- `prefers-reduced-motion`: reveals já visíveis, sem animação de entrada do pet, sem smooth scroll
  forçado, durações de transição reduzidas.

Breakpoints principais: 360px (base) → 480 / 560 / 600 / 640 / 720 / 760 / 800 / 900 / 980 / 1000 /
1024 → 1180 → 1400. O hero muda de composição em empilhada (até 899px) para cartão com palco
absoluto (≥900px); o cabeçalho fixo translúcido aparece apenas em ≥1024px; o painel ganha sidebar
fixa em ≥960px e grade de duas colunas em ≥1400px.

## 3. Decisões de interface

### Site

- **Faixa demonstrativa:** `role="note"` no topo, sempre visível, estática (não fixa) para não
  consumir altura no celular.
- **Barra de emergência:** `position: sticky; top: 0` como filho direto do `body`, portanto visível
  sem rolagem (aparece em menos de 2s, sem JS) e grudada no topo durante a navegação. Contém
  `tel:` com o número fictício e botão de WhatsApp com mensagem de emergência pré-preenchida.
- **Cabeçalho fixo translúcido:** `position: fixed` em `top: var(--bar-h)`, com
  `backdrop-filter: blur`, oculto por padrão. Um `IntersectionObserver` no `.hero` o mostra ao rolar
  em ≥1024px e o marca como `inert` quando oculto (fora da ordem de tabulação).
- **Hero:** `.hero-card` é container (`container-type: inline-size`) e isola o empilhamento. Dois
  pseudo-elementos (`::before` bordô, `::after` petróleo) fazem cross-fade de opacidade conforme
  `data-pet`. No desktop, `.hero-stage` é `absolute; inset: 0` (palco atrás do conteúdo, sem
  capturar cliques) e a palavra usa `font-size: 24cqw` (≈85% da largura do cartão) com `top: 64%`;
  os rabiscos ficam próximos à cabeça; o texto ocupa a coluna esquerda acima da palavra. No mobile,
  o palco entra em fluxo entre o texto e os CTAs, a palavra fica em `21.5cqw` e o alternador é
  empilhado abaixo dos botões, sem cobrir o animal.
- **Alternador cão/gato:** botões com `aria-pressed`, imagens com `aria-hidden` alternado, texto
  alternativo descritivo e `theme-color` atualizado. As duas imagens ficam no HTML (a do gato é
  `loading="lazy"` e é forçada a `eager` no primeiro clique).
- **Agendamento rápido:** pílula com três `select`s (serviço, espécie, período). Ao enviar,
  pré-seleciona as opções equivalentes no wizard, limpa erros, pula para a primeira etapa pendente,
  rola até a seção e move o foco para a legenda da etapa. Sem valores, apenas rola e explica.
- **Wizard de 4 etapas:** `fieldset`/`legend` por etapa, `role="progressbar"` com `aria-valuenow`,
  indicadores laterais (`is-current` / `is-done`), erros por etapa com `aria-invalid` no campo de
  nome, resumo na etapa 4 e prévia da mensagem estilo WhatsApp. A prévia e a mensagem final usam
  `escapeHtml` para o nome do pet. A mensagem segue o modelo
  `Olá! Quero agendar [frase do serviço] para meu [espécie] chamado [nome], no período da [período].`
  com frases por serviço (ex.: Emergência 24h → "atendimento de Emergência 24h"; Clínica geral →
  "uma consulta de Clínica geral"; Cirurgia → "uma avaliação de Cirurgia"; os demais usam o próprio
  nome). O envio abre `wa.me` em nova aba via âncora sintética (`target="_blank" rel="noopener"`),
  evitando bloqueio de pop-up pelo navegador, e mostra um toast lembrando que o número é fictício.
- **Serviços:** bento de 8 cartões (4 colunas no desktop), com o cartão de Emergência em destaque
  bordô ocupando 2×2, ícones SVG próprios e botão "Agendar pelo WhatsApp" com mensagem específica
  por serviço.
- **Emergência:** três passos numerados (chamar, chegar, equipe assume) + cartão bordô de endereço
  fictício com "Traçar rota" (Google Maps) e "Avisar que estou indo" (WhatsApp).
- **Estrutura:** faixa creme com bento 12 colunas (7/5 e 5/7), fotos ilustrativas com selo
  "Imagem ilustrativa"; a foto do centro cirúrgico recebe tratamento quente via CSS.
- **Equipe e depoimentos:** marcados como exemplos demonstrativos (selos, avatares-monograma e
  textos de disclaimer). A equipe usa placas em bordô, petróleo e creme com anéis concêntricos como
  textura de "carimbo".
- **Localização:** endereço fictício, horário 24h, mapa incorporado genérico de Linhares/ES
  (`output=embed`, sem chave), legenda e chips abaixo do mapa (fora do iframe, para não cobrir a
  atribuição do Google) e botão "Traçar rota".
- **FAQ:** acordeão acessível com `button` + `aria-expanded`/`aria-controls`/`aria-hidden`; um item
  aberto por vez; animação por `grid-template-rows`; o primeiro item já inicia aberto. Ícone: "+"
  fechado, "−" aberto.
- **Reveal on scroll:** `[data-reveal]` com `IntersectionObserver` (uma vez por elemento) e atrasos
  escalonados por `--delay`. Sem JS ou com movimento reduzido, tudo fica visível (classe `no-js` e
  media query).

### Painel

- Shell em grade: sidebar bordô (vira faixa horizontal com navegação rolável no mobile; sticky em
  ≥960px), topbar com busca e link "Novo agendamento" (leva ao wizard do site), callout de prévia,
  4 KPIs, colunas de agenda + rail (fila e vacinas).
- **Agenda do dia:** tabela semântica com 9 linhas fictícias (`data-status`, `data-search`). Em
  ≤759px vira cartões via `display: grid` + `td::before { content: attr(data-label) }`.
- **Filtros e busca:** chips por status com `aria-pressed`, busca normalizada (sem acentos, múltiplos
  termos), contagem `aria-live`, estado vazio e "Limpar filtros"; atalho `/` foca a busca quando o
  foco não está em campo de texto.
- **Fila de emergência:** cartões por prioridade (vermelho, laranja, amarelo) com tempo de espera.
  "Iniciar atendimento" substitui o botão por um status "Em atendimento" (simulação), decrementa o
  badge, o KPI e o badge da navegação e mostra um toast; ao esvaziar, exibe mensagem de fila zerada.
- **Lembretes de vacina:** botões "Enviar lembrete" simulam o envio (ficam desabilitados com
  "Lembrete enviado", esmaecem o item e mostram toast). Nenhuma mensagem real é enviada.
- **Navegação:** itens habilitados atualizam `is-active`/`aria-current` ao clique; "Tutores" e
  "Relatórios" ficam visivelmente desabilitados ("em breve".

## 4. Acessibilidade

- HTML semântico: `header`, `nav`, `main`, `section` com `aria-labelledby`, `footer`, `address`,
  listas de definição/descrição onde cabe; link "Pular para o conteúdo".
- Foco visível customizado: `:focus-visible` com anel de 3px, cor `--focus` por contexto (bordô em
  fundo claro; turquesa em fundo escuro/bordô). Itens de opção do wizard usam `:has(input:focus-visible)`.
- Alvos de toque com no mínimo 44px de altura (botões, links de navegação, chips, FAQ, ícones do
  menu, itens da sidebar e ações do painel).
- `aria-pressed` no alternador cão/gato e nos filtros; `aria-expanded` no menu mobile e no FAQ;
  `aria-live="polite"` na contagem da agenda; `role="progressbar"` no wizard; `role="status"` no toast.
- Texto do toast é substituído por `textContent`; a prévia do wizard usa `innerHTML` apenas com
  partes do usuário escapadas.
- `prefers-reduced-motion` respeitado em CSS e JS (scroll automático em vez de suave; observers
  mostram tudo imediatamente quando não há necessidade de animação).
- Sem dependências externas de JS; únicos recursos de terceiros são o iframe do Google Maps e o
  link `wa.me` (aberto apenas por ação do usuário).

## 5. Arquivos e proveniência

| Arquivo | Origem / nota |
| --- | --- |
| `assets/fonts/*.woff2` | Baloo 2 e Manrope (Google Fonts, licença SIL Open Font License 1.1), subsets latin e latin-ext, auto-hospedadas. |
| `assets/img/hero-dog.webp` | Foto de cão (Unsplash `2JihaEVs8Dc`), fundo removido localmente com `rembg` (modelo `u2net` + alpha matting), 760×1100, WebP q88. |
| `assets/img/hero-cat.webp` | Foto de gato (Unsplash `budlzsuLwR4`), mesmo processo de recorte, 680×1514, WebP q88. |
| `assets/img/estrutura-cirurgico.jpg` | Unsplash `DE6rYp1nAho` (centro cirúrgico), 1400×787, com filtro quente via CSS. |
| `assets/img/estrutura-internacao.jpg` | Unsplash `faJq80MPLGI` (cão internado em cama), 1400×933. |
| `assets/img/estrutura-laboratorio.jpg` | Unsplash `_9xRHrMOjeg` (laboratório), 1400×933. |
| `assets/img/estrutura-farmacia.jpg` | Pexels `6129587` (gavetas organizadoras de medicamentos), corte 1400×1000 e ajuste leve de cor. |
| `assets/favicon.svg` | Pata em quadrado bordô arredondado, desenhada para o projeto. |
| `assets/og-vidapet.jpg` / `assets/og-painel.jpg` | Cartões Open Graph 1200×630 compostos localmente com Pillow a partir das fontes, do recorte do cão e de uma captura do painel. |
| Ícones, rabiscos, ondas e texturas | SVGs e gradientes autorais inline em `index.html`, `painel.html` e `styles.css`. |

Todas as imagens são ilustrativas e usadas apenas nesta prévia demonstrativa; nenhuma representa o
hospital, sua equipe ou seus pacientes reais. O endereço, telefone, profissionais, tutores, pets e
depoimentos são fictícios.

## 6. Observações sobre o detector Impeccable

O `impeccable detect` foi executado sobre `index.html` e `painel.html` na versão final. Os 16
apontamentos restantes são esperados ou falsos positivos:

- **cream-palette (2):** a paleta creme/bordô é obrigatória pelo briefing.
- **radial-halo (2) e low-contrast em gradientes (7):** o hero, a faixa de agendamento e o CTA
  final usam gradientes radiais/lineares escuros (bordô → bordô profundo). O detector compara o
  texto com a cor de fundo da seção e não com o gradiente real; os pares reais estão na tabela de
  contraste acima (por exemplo, creme sobre bordô = 9,1:1).
- **repeating-stripes-gradient (2):** são anéis concêntricos radiais decorativos nas placas de
  monograma da equipe, não faixas listradas.
- **buried-raster (1):** a imagem do gato fica com `opacity: 0` de propósito até o alternador ser
  acionado.
- **cramped-padding (2):** o iframe do mapa preenche o quadro arredondado por design, e as seções
  usam `padding-block` no próprio bloco.

Os alertas de texto pequeno foram zerados: rótulos e selos ficaram em ≥ 11,2px e os textos
funcionais do painel em ≥ 12px (`.75rem`). A animação de pulso do ponto do selo "Aberto 24h" foi
removida.

## 6.1 Verificação realizada

- **Navegador:** Playwright + Chromium em 360, 390, 768, 1024, 1280 e 1440px; sem rolagem
  horizontal em nenhuma largura e sem erros de console em `index.html` e `painel.html`.
- **Hero:** alternador cão/gato troca o animal e o fundo (bordô → petróleo), atualiza `theme-color`
  e `aria-pressed`; o cabeçalho fixo translúcido aparece ao rolar em ≥ 1024px (com `inert` quando
  oculto); o menu mobile abre, fecha com Escape e devolve o foco ao botão.
- **Agendamento:** a barra rápida pré-seleciona serviço/espécie/período e leva à etapa 4; a prévia
  escapa HTML do nome do pet; o envio abre o `wa.me` com a mensagem completa; voltar percorre as
  etapas e oculta o botão na etapa 1.
- **Conteúdo:** FAQ mantém um item aberto por vez e atualiza `aria-expanded`/`aria-hidden`;
  `prefers-reduced-motion` deixa todos os reveals visíveis; sem JavaScript o formulário é
  substituído pelo aviso com WhatsApp e o FAQ fica aberto.
- **Painel:** filtros por status, busca sem acentos, estado vazio e "Limpar filtros"; "Iniciar
  atendimento" atualiza cartão, KPI e badges; "Enviar lembrete" fica desabilitado com "Lembrete
  enviado". Layout conferido em 390, 1024, 1280 e 1440px (topbar em duas linhas até 1279px e em
  uma linha a partir de 1280px).
- **Mapa:** o iframe incorporado do Google Maps carrega Linhares/ES após rolagem até a seção
  (carregamento tardio do próprio Google); a legenda fica abaixo do quadro, fora do iframe.
- **HTML:** IDs únicos (93 no site, 39 no painel), tags balanceadas e todos os caminhos locais
  resolvidos dentro da pasta.

## 7. Como visualizar

- Abrir `index.html` diretamente ou servir a pasta com `python -m http.server 8765` e acessar
  `http://127.0.0.1:8765/index.html` (recomendado para carregar as fontes via HTTP).
- `painel.html` está na mesma pasta e é linkado do hero, do menu mobile, do cabeçalho fixo, do
  rodapé e do callout do painel.
- Todos os caminhos locais são relativos (`assets/...`, `styles.css`, `script.js`), prontos para
  publicação em subpasta do GitHub Pages. As tags `og:image`/`twitter:image` já apontam para as URLs
  absolutas da publicação em https://joaopedrovl.github.io/SitesDemonstrativos/vidapet/.

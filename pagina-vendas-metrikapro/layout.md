# Layout - MetrikaPRO Landing Page

Especificacao completa de todas as secoes da pagina.

---

## Design System (Extraido do Design Aprovado)

### Paleta de Cores (Azul Profundo Elegante)
- `--primary`: #1E3A8A (azul marinho profundo)
- `--primary-mid`: #2563EB (azul medio para gradientes)
- `--primary-hover`: #1E40AF (azul hover)
- `--primary-light`: rgba(30, 58, 138, 0.06) (azul fundo badges)
- `--primary-glow`: rgba(37, 99, 235, 0.12) (glow sutil)
- `--bg`: #F7F8FB (fundo geral, tom neutro frio)
- `--white`: #FFFFFF (fundo cards/secoes)
- `--text-main`: #0C1222 (texto principal, quase preto)
- `--text-secondary`: #374151 (texto secundario mais forte)
- `--text-muted`: #6B7280 (texto auxiliar)
- `--text-light`: #9CA3AF (texto discreto/labels)
- `--border`: #E5E7EB (bordas)
- `--border-subtle`: #F0F1F3 (bordas muito sutis)
- `--green`: #059669 (positivo/sucesso, tom mais escuro e elegante)
- `--green-bg`: rgba(5, 150, 105, 0.08)
- `--red`: #DC2626 (negativo)
- `--red-bg`: rgba(220, 38, 38, 0.08)
- `--ai-bg`: rgba(30, 58, 138, 0.04) (fundo cards IA)
- `--ai-border`: rgba(30, 58, 138, 0.08) (borda cards IA)

### Font Pairing
- **Headings:** Clash Display (fontshare), weights: 500, 600, 700
- **Body:** Inter (Google Fonts), weights: 400, 500, 600
- NUNCA mudar essas fontes ao longo da pagina

### Espacamento Base
- Container: max-width 1180px, padding 0 24px
- Border-radius padrao: 10px
- Border-radius cards grandes: 16px
- Transicao global: 280ms cubic-bezier(0.4, 0, 0.2, 1)

### Principio Visual
- Elementos discretos, nunca gritantes. Sombras layered e sutis.
- Botoes menores e mais compactos. Textos 1px menores no geral.
- Badge do hero: fundo branco com borda sutil e dot verde pulsante (nao fundo azul vibrante).
- Titulo hero: span em destaque usa background-clip gradient (#1E3A8A -> #2563EB), nao cor solida.
- Dots do mockup: cores reais (vermelho, amarelo, verde), nao cinza.

---

## Secao 0: Header (Sticky)

### Arquetipo e Constraints
- Arquetipo: Sticky Header
- Constraints: Glassmorphism (Efeitos), Fixed Element (Layout)
- Justificativa: Header transparente com blur cria profundidade sem pesar

### Conteudo
- Logo: "Metrika" (--text-main) + "PRO" (--primary)
- Links: "Funcionalidades", "Precos"
- Botoes: "Entrar" (outline), "Comecar Gratis" (primary)

### Layout
- height: 64px, display: flex, align-items: center
- position: sticky, top: 0, z-index: 100
- Logo a esquerda, nav-links a direita com gap: 8px (links com padding interno)

### Tipografia
- Logo: Clash Display, 20px, weight 700, letter-spacing -0.03em
- Links: Inter, 13px, weight 500, color --text-muted, padding 8px 14px, border-radius 8px
- Botao Entrar: Inter, 13px, weight 500, btn-ghost (border 1px solid --border)
- Botao Primary: Inter, 13px, weight 500

### Cores e Efeitos
- Background: rgba(247, 248, 251, 0.9)
- backdrop-filter: blur(16px)
- border-bottom: 1px solid var(--border-subtle)

### Interatividade
- Links hover: color --text-main, background rgba(0,0,0,0.03), 280ms ease
- Btn-ghost hover: color --text-main, border-color --text-light, background --white
- Btn-primary hover: background --primary-hover, translateY(-1px), box-shadow 0 4px 12px rgba(30,58,138,0.2)

### Responsividade
- <= 992px: nav-links display: none (futuramente hamburger menu)

---

## Secao 1: Hero

### Arquetipo e Constraints
- Arquetipo: Split Assimetrico (60/40 texto/visual)
- Constraints: Headline >150px (Tipografia), Shadow Depth (Camadas), Hover Lift (Interacao)
- Justificativa: Split assimetrico cria hierarquia clara entre copy persuasiva e prova visual do produto

### Conteudo
- Badge: "Inteligencia Artificial 24/7"
- H1: "O analista de marketing que trabalha" + span accent "enquanto voce dorme"
- Subtitulo: "De 'nao sei onde esta o problema' para 'sei exatamente o que fazer' em 5 minutos. Pare de queimar dinheiro e escale seu ROAS hoje."
- CTA: "Comecar 7 Dias Gratis"
- Micro-copy: "Sem compromisso . Cancele a qualquer momento"

### Layout
- padding: 72px 0 100px, min-height: calc(100vh - 64px), display: flex, align-items: center
- display: grid, grid-template-columns: 1fr 1.1fr, gap: 64px, align-items: center
- Texto a esquerda, mockup a direita

### Tipografia
- Badge: Inter, 12px, weight 500, color --text-secondary, fundo --white, border 1px solid --border, shadow 0 1px 3px rgba(0,0,0,0.04), dot verde pulsante a esquerda
- H1: Clash Display, clamp(38px, 4.5vw, 56px), weight 600, line-height 1.08, letter-spacing -0.025em
- H1 span: background gradient linear 135deg --primary para --primary-mid, -webkit-background-clip text, -webkit-text-fill-color transparent
- Subtitulo: Inter, 15px, weight 400, color --text-muted, line-height 1.7, max-width 440px
- CTA: Inter, 14px, weight 600, com seta SVG a direita que desliza 3px no hover
- Micro-copy: Inter, 11px, weight 400, color --text-light, letter-spacing 0.01em

### Elemento Visual: Dashboard Mockup
- Container: background --white, border-radius 16px, border 1px solid --border
- box-shadow layered: 0 1px 2px rgba(0,0,0,0.03), 0 4px 12px rgba(0,0,0,0.04), 0 16px 40px rgba(0,0,0,0.04)
- Header do mockup: padding 12px 16px, background --bg, border-bottom 1px solid --border-subtle
  - 3 dots: 8px circles com cores reais (vermelho #FCA5A5, amarelo #FCD34D, verde #6EE7B7), gap 5px
  - URL bar: background --white, border 1px solid --border-subtle, border-radius 6px, font-size 10px, weight 500, letter-spacing 0.01em
- Body do mockup: padding 24px
  - Stats Row: grid 3 colunas (Faturamento R$47.832 +18%, ROAS 5.08 +12%, CPA R$18,40 -8%)
    - Cada stat: padding 14px, background --bg, border-radius 10px, border 1px solid --border-subtle
    - Mini-label: 10px, weight 500, uppercase, letter-spacing 0.06em, color --text-light
    - Mini-value: 18px, weight 700, color --text-main (ROAS em --primary)
    - Mini-tag: 10px, weight 600, pill com fundo verde/vermelho sutil
  - Chart: 7 barras, flex, gap 8px, height 80px
    - Barras cinza: background --border, border-radius 3px 3px 0 0
    - Barra active: background --primary
    - Hover em qualquer barra: background --primary-mid
  - AI Tip: padding 12px 14px, background --ai-bg, border 1px solid --ai-border, border-radius 8px
    - Label "IA MetrikaPRO": 9px, weight 700, uppercase, letter-spacing 0.06em, background --primary, color white, pill 3px 7px, border-radius 4px
    - Texto: Inter, 11px, weight 400, color --text-secondary, line-height 1.5

### Animacoes
- Hero NAO tem animacao de entrada (regra do projeto)
- Barras do chart: animacao pos-carregamento, scaleY de 0 para valor final, 800ms cubic-bezier(0.34, 1.56, 0.64, 1), stagger 100ms cada barra, delay inicial 500ms
- Badge IA: pulse sutil no icone, opacity 0.6 -> 1, 2s infinite ease-in-out

### Responsividade
- <= 992px: grid-template-columns: 1fr, text-align: center, hero-subtitle margin: 0 auto 40px, H1: 48px
- <= 768px: H1: 36px, padding: 48px 0 60px

---

## Secao 2: Integracoes (Logo Bar)

### Arquetipo e Constraints
- Arquetipo: Balanced (densidade equilibrada)
- Constraints: Stagger (Movimento), Hover Lift (Interacao)
- Justificativa: Barra discreta de logos cria credibilidade sem competir com o hero

### Conteudo
- Label: "Integracao nativa com"
- Logos: Kiwify, Hotmart, Guru, Eduzz, Meta Ads

### Layout
- padding: 60px 0
- background: --white
- border-top: 1px solid --border
- Logos: display flex, justify-content center, gap 60px, flex-wrap wrap

### Tipografia
- Label: Inter, 12px, weight 600, text-transform uppercase, letter-spacing 0.1em, color --text-muted, text-align center, margin-bottom 40px
- Logo items: Inter, 20px, weight 700, color #94A3B8

### Animacoes
- data-aos="fade-up", duration 700ms, once: true
- Logos aparecem com stagger: delay 100ms entre cada logo
- Efeito: fade-up individual em cada logo

### Interatividade
- Hover em cada logo: color transicao para --text-main, 200ms ease

### Responsividade
- <= 768px: gap 32px, font-size 16px

---

## Secao 3: Problema vs. Solucao (Beneficios)

### Arquetipo e Constraints
- Arquetipo: Bento Box (cards de tamanhos variados como caixa bento)
- Constraints: Overlap Elements (Layout), Hover Lift (Interacao), Gradiente Linear (Cor)
- Justificativa: Bento box evita o padrao generico de 3 cards iguais e cria hierarquia visual entre beneficios. O primeiro card (Analise IA) e maior, ocupando 2 colunas, destacando o diferencial principal.

### Conteudo
- Titulo: "Por que escolher o MetrikaPRO?"
- Subtitulo: "Inteligencia artificial trabalhando 24/7 para voce tomar decisoes baseadas em dados, nao em palpites."
- Card 1 (GRANDE): "Analise Inteligente Diaria" + "Receba todo dia um diagnostico completo. A IA identifica gargalos, compara com benchmarks e sugere o que ajustar."
- Card 2: "Tudo em Um So Lugar" + "Faturamento de multiplas plataformas + gastos do Meta Ads integrados. ROAS e CPA calculados em tempo real."
- Card 3: "Escala Profissional" + "Gerencie seu proprio produto ou dezenas de clientes com dashboards compartilhaveis e white-label."

### Layout
- padding: 100px 0
- background: --bg-light
- Titulo + subtitulo: centralizados, max-width 600px, margin 0 auto 60px
- Grid Bento: display grid, grid-template-columns: repeat(2, 1fr), gap: 20px
  - Card 1: grid-column: span 2 (ocupa linha inteira)
    - Layout interno: display grid, grid-template-columns: 1.2fr 0.8fr, gap: 40px
    - Lado esquerdo: titulo + descricao + mini-lista de 3 items com check icons
    - Lado direito: ilustracao decorativa — mockup simplificado de um grafico de funil com etapas (Impressoes -> Cliques -> LP -> Checkout -> Venda), linhas conectando, com degradê de --primary para --green, cada etapa com um circulo e percentual
  - Card 2 e Card 3: 1 coluna cada

### Tipografia
- Titulo secao: Clash Display, clamp(28px, 4vw, 42px), weight 600, line-height 1.15, color --text-main
- Subtitulo secao: Inter, 16px, weight 400, color --text-muted, line-height 1.7, max-width 600px
- Card titulo: Clash Display, 22px, weight 600, color --text-main, margin-bottom 12px
- Card descricao: Inter, 15px, weight 400, color --text-muted, line-height 1.6

### Cores dos Cards
- Background: --white
- Border: 1px solid var(--border)
- Border-radius: 20px
- Padding: 40px
- Card 1 (destaque): borda esquerda 3px solid --primary, ou gradiente sutil no background: linear-gradient(135deg, rgba(0,102,255,0.03), transparent)

### Animacoes
- Cada card: data-aos="fade-up", stagger 150ms
- Grafico de funil no card 1: animacao pos-scroll — as barras crescem da esquerda para direita com stagger 200ms, CSS animation triggered por IntersectionObserver

### Interatividade
- Cards hover: translateY(-6px), box-shadow 0 20px 40px rgba(15, 23, 42, 0.06), 350ms cubic-bezier(0.16, 1, 0.3, 1)
- Card 1 hover: border-left-color mais saturado, glow sutil

### Responsividade
- <= 992px: grid-template-columns: 1fr, card 1 grid-column: span 1, layout interno do card 1 vira coluna unica
- <= 768px: padding 60px 0, cards padding 28px

---

## Secao 4: Dashboard em Tempo Real (Metricas)

### Arquetipo e Constraints
- Arquetipo: Split Vertical (50/50 texto/visual)
- Constraints: Counter Animation (Movimento), Selective Color (Cor), Sticky Element (Layout)
- Justificativa: Split vertical com metricas a esquerda e visual grande a direita cria impacto. Counter animation nos numeros gera engagement.

### Conteudo
- Titulo: "Acompanhe seus resultados minuto a minuto"
- Descricao: "Chega de esperar relatorios mensais ou se perder em planilhas complexas. Tenha os numeros que importam na palma da mao."
- Metricas:
  1. "Faturamento Total" (label) + "R$ 47.832" (valor) + "Real-time" (tag)
  2. "Investimento Meta Ads" (label) + "R$ 9.420" (valor) + "Sincronizado" (tag)
  3. "ROAS Automatico" (label) + "5.08" (valor) + "Faturamento / Investimento" (tag)
  4. "CPA" (label) + "R$ 18,40" (valor) + "Custo por Aquisicao" (tag)

### Layout
- padding: 100px 0
- background: --white
- display: grid, grid-template-columns: 1fr 1fr, gap: 80px, align-items: center
- Lado esquerdo: titulo + descricao + grid 2x2 de metricas
  - Grid metricas: display grid, grid-template-columns: 1fr 1fr, gap: 16px
  - Cada metrica: padding 24px, background --bg-light, border-radius 16px, border 1px solid --border
- Lado direito: mockup de dashboard maior e mais detalhado
  - Janela de browser: border-radius 16px, overflow hidden, box-shadow 0 40px 80px rgba(15,23,42,0.1)
  - Header: 3 dots + url bar "metrikapro.ai/dashboard"
  - Body: dark background (#0F1117) com grafico SVG de area (linhas curvas azul + verde), 4 mini stat badges no topo, tabela de vendas recentes no bottom

### Tipografia
- Titulo: Clash Display, clamp(28px, 4vw, 42px), weight 600, line-height 1.15
- Descricao: Inter, 16px, weight 400, color --text-muted, line-height 1.7, margin-bottom 40px
- Metrica label: Inter, 12px, weight 500, color --text-muted, text-transform uppercase, letter-spacing 0.05em
- Metrica valor: Clash Display, 28px, weight 700, color --text-main
- Metrica tag: Inter, 11px, weight 500, color --primary, background --primary-light, padding 3px 8px, border-radius 6px

### Animacoes
- Numeros das metricas: Counter animation de 0 ate valor final, 1500ms, easing ease-out, triggered por IntersectionObserver quando a secao entra no viewport (threshold 0.3)
- Format: numeros com separadores de milhar e virgula decimal
- Mockup do dashboard: fade-in sutil do lado direito, translateX(20px) para 0, 800ms ease-out

### Interatividade
- Hover em cada metrica card: border-color --primary, background linear-gradient(135deg, --primary-light, transparent), 250ms ease
- Tooltips on hover mostrando "(atualizado a cada 5 min)" — tooltip aparece com fade 200ms, background --text-main, color --white, font-size 11px, padding 6px 10px, border-radius 6px, position absolute top -40px

### Responsividade
- <= 992px: grid-template-columns: 1fr, mockup do dashboard aparece abaixo
- <= 768px: grid metricas vira 1 coluna

---

## Secao 5: Como Funciona (Steps IA)

### Arquetipo e Constraints
- Arquetipo: Scroll Storytelling (narrativa que se desenrola)
- Constraints: Stagger (Movimento), Diagonal Divider (Layout), Selective Color (Cor)
- Justificativa: Processo em 3 passos funciona melhor como storytelling vertical com conexoes visuais entre passos, nao como cards lado a lado.

### Conteudo
- Titulo: "Seu analista de marketing em 3 passos"
- Passo 1: numero "01" + titulo "Conecte suas plataformas" + descricao "Kiwify, Hotmart, Eduzz, Guru + Meta Ads em minutos."
- Passo 2: numero "02" + titulo "A IA analisa o funil" + descricao "Processa engajamento, CTR, taxas de checkout e vendas diariamente."
- Passo 3: numero "03" + titulo "Receba acoes prioritarias" + descricao "Descubra o gargalo e o plano de acao exato para melhorar seu lucro."

### Layout
- padding: 100px 0
- background: --bg-light
- Titulo: centralizado, margin-bottom 80px
- Steps: layout vertical central, max-width 800px, margin 0 auto
- Cada step: display grid, grid-template-columns: 80px 1fr, gap: 40px, align-items: start
  - Coluna esquerda: numero grande + linha vertical conectora
  - Coluna direita: titulo + descricao + icone visual
- Linha conectora: entre cada step, linha vertical de 60px height, width 2px, background gradiente de --primary para --border, posicionada no centro da coluna de numeros
- Espacamento entre steps: margin-bottom 60px (exceto ultimo)

### Tipografia
- Titulo secao: Clash Display, clamp(28px, 4vw, 42px), weight 600, text-align center
- Numero do passo: Clash Display, 48px, weight 700, color --primary, opacity 0.2
- Titulo do passo: Clash Display, 24px, weight 600, color --text-main, margin-bottom 8px
- Descricao do passo: Inter, 15px, weight 400, color --text-muted, line-height 1.6

### Elementos visuais decorativos por step
- Step 1: icones das plataformas (K, H, E, G, M) em circulos de 36px, background --bg-light, border 1px solid --border, dispostos em arco sutil abaixo da descricao, gap 8px
- Step 2: mini representacao de grafico sendo analisado — 3 barrinhas com "lupa" SVG sobreposta, cores --primary com opacidades variadas
- Step 3: card simulando notificacao "Acao: Aumentar budget Conjunto #02" com checkmark verde, background --ai-bg, border --ai-border

### Animacoes
- Cada step: data-aos="fade-up", stagger 200ms entre steps
- Numero: scale de 0.8 para 1, 600ms ease-out
- Linha conectora: height de 0 para 60px, triggered apos o step anterior completar animacao, 400ms ease
- Step 3 card de notificacao: slide-in da direita, translateX(20px) para 0, 600ms ease-out

### Interatividade
- Hover no numero: opacity de 0.2 para 1, scale 1.1, color --primary, 300ms ease

### Responsividade
- <= 768px: grid-template-columns: 1fr, numero fica aline start acima do titulo, linha conectora escondida

---

## Secao 6: Planos e Precos

### Arquetipo e Constraints
- Arquetipo: Floating Cards (cards que parecem flutuar)
- Constraints: Hover Lift (Interacao), Selective Color (Cor), Scale In (Movimento)
- Justificativa: Cards flutuantes com o plano "Pro" elevado e com borda destacada cria hierarquia visual que guia o usuario para a opcao recomendada.

### Conteudo
- Titulo: "Escolha o plano ideal para sua escala"
- Subtitulo: "7 dias gratis em todos os planos. Sua IA comeca a trabalhar hoje."
- 4 planos:

**Starter** (1 projeto, R$ 97/mes):
- Relatorios diarios com IA
- Identificacao de gargalos
- Kiwify, Hotmart, Guru, Eduzz
- Integracao Meta Ads
- ROAS/CPA automatico
- Dashboard compartilhavel
- CTA: "Comecar Gratis"

**Pro — Mais Popular** (5 projetos, R$ 197/mes):
- Relatorios diarios com IA
- Identificacao de gargalos
- Benchmarks personalizados
- Kiwify, Hotmart, Guru, Eduzz
- Integracao Meta Ads
- Suporte prioritario
- CTA: "Comecar Gratis"

**Business** (10 projetos, R$ 397/mes):
- Relatorios diarios com IA
- Acoes prioritarias sugeridas
- Benchmarks personalizados
- Todas as integracoes
- Dashboards para clientes
- Suporte prioritario
- CTA: "Comecar Gratis"

**Agencia** (Projetos ilimitados, R$ 997/mes):
- Relatorios diarios com IA
- Acoes prioritarias sugeridas
- Benchmarks personalizados
- Todas as integracoes
- Dashboards white-label
- Suporte dedicado
- CTA: "Comecar Gratis"

### Layout
- padding: 100px 0
- background: --white
- Titulo + subtitulo: centralizados, margin-bottom 60px
- Cards: display grid, grid-template-columns: repeat(4, 1fr), gap: 20px
- Card Pro: translateY(-12px) permanente, z-index 2 — se destaca dos outros
- Cada card: padding 36px 28px, border-radius 20px, border 1px solid --border, background --white, position relative

### Tipografia
- Titulo secao: Clash Display, clamp(28px, 4vw, 42px), weight 600
- Subtitulo secao: Inter, 16px, weight 400, color --text-muted
- Card: badge label (ex: "Mais Popular"): Inter, 11px, weight 700, text-transform uppercase, letter-spacing 0.05em
- Nome do plano: Clash Display, 22px, weight 600
- Descricao foco: Inter, 13px, weight 500, color --text-muted
- Preco: Clash Display, 36px, weight 700, color --text-main
- Preco sufixo "/mes": Inter, 14px, weight 400, color --text-muted
- "7 dias gratis": Inter, 12px, weight 600, color --green
- Feature item: Inter, 14px, weight 400, color --text-muted, padding-left 24px com check SVG antes
- CTA botao: Inter, 14px, weight 600

### Cores dos Cards
- Starter, Business, Agencia: background --white, border --border
- Pro (destaque): border 2px solid --primary, box-shadow 0 20px 60px rgba(30, 58, 138, 0.1)
- Badge "Mais Popular": background --primary, color --white, padding 4px 12px, border-radius 100px, position absolute, top -12px, left 50%, transform translateX(-50%)
- Check icons nas features: color --green (16px SVG checkmark)
- CTA Starter/Business/Agencia: btn-outline (border --border, color --text-main)
- CTA Pro: btn-primary (background --primary, color --white)

### Animacoes
- Cards: data-aos="fade-up", stagger 100ms
- Card Pro: delay extra 0ms (aparece junto, mas o translateY ja cria destaque)
- Preco: Counter animation de "R$ 0" ate valor final, 800ms, triggered por IntersectionObserver

### Interatividade
- Cards hover (exceto Pro): translateY(-8px), border-color --primary-light, box-shadow 0 16px 40px rgba(15, 23, 42, 0.06), 350ms cubic-bezier(0.16, 1, 0.3, 1)
- Card Pro hover: translateY(-16px) (amplifica o efeito), box-shadow 0 24px 60px rgba(0, 102, 255, 0.15)
- CTA hover: mesmo comportamento dos botoes globais
- Feature items hover: color --text-main, check icon scale 1.2, 200ms ease

### Responsividade
- <= 1200px: grid-template-columns: repeat(2, 1fr), card Pro volta ao baseline (translateY: 0)
- <= 768px: grid-template-columns: 1fr, cards empilhados, padding 28px 20px

---

## Secao 7: CTA Final

### Arquetipo e Constraints
- Arquetipo: Isolated Element (elemento sozinho com muito espaco negativo)
- Constraints: Gradiente Radial (Cor), Breathe Loop (Movimento)
- Justificativa: CTA final deve ser limpo, focado, com muita respiracao e um unico foco de atencao.

### Conteudo
- Titulo: "Economize horas toda semana com analises automaticas"
- Subtitulo: "Comece agora e veja o MetrikaPRO trabalhando pelo seu ROAS em minutos."
- CTA: "Comecar 7 Dias Gratis"
- Micro-copy: "Sem compromisso . Cancele a qualquer momento"

### Layout
- padding: 120px 0
- background: gradiente radial sutil — radial-gradient(ellipse at center, rgba(30,58,138,0.04), transparent 70%) sobre --bg
- text-align: center
- Conteudo: max-width 600px, margin 0 auto

### Tipografia
- Titulo: Clash Display, clamp(28px, 4vw, 42px), weight 600, line-height 1.15, margin-bottom 16px
- Subtitulo: Inter, 16px, weight 400, color --text-muted, margin-bottom 40px
- CTA: Inter, 16px, weight 600
- Micro-copy: Inter, 12px, color --text-muted, margin-top 12px

### Animacoes
- Titulo e subtitulo: data-aos="fade-up"
- CTA: pulse sutil na box-shadow — keyframe breathe: 0% box-shadow 0 4px 15px rgba(30,58,138,0.15), 50% box-shadow 0 8px 30px rgba(30,58,138,0.25), 100% box-shadow 0 4px 15px rgba(30,58,138,0.15), 3s infinite ease-in-out
- Decorativo: 2 circulos de gradiente radial azul marinho muito sutil (opacity 0.03) flutuando lentamente atras do conteudo, animacao float-slow: translateY(0) -> translateY(-20px) -> translateY(0), 8s infinite ease-in-out

### Interatividade
- CTA hover: translateY(-2px), box-shadow amplificada, 250ms ease

### Responsividade
- <= 768px: padding 80px 0

---

## Secao 8: Rodape

### Arquetipo e Constraints
- Arquetipo: Minimal (poucos elementos, maximo respiro)
- Constraints: Monocromatico (Cor)
- Justificativa: Rodape clean e minimo, nao compete com o CTA final

### Conteudo
- Logo: "MetrikaPRO"
- Links: Documentacao, Termos de Uso, Privacidade
- Suporte WhatsApp: botao/link
- Copyright: "(c) 2026 MetrikaPRO. Todos os direitos reservados."

### Layout
- padding: 48px 0
- border-top: 1px solid --border
- background: --white
- display: grid, grid-template-columns: 1fr auto 1fr, align-items: center
  - Esquerda: logo
  - Centro: links com separador " . " entre eles
  - Direita: copyright, text-align right

### Tipografia
- Logo: Clash Display, 18px, weight 700
- Links: Inter, 13px, weight 500, color --text-muted
- Copyright: Inter, 12px, weight 400, color --text-light (#94A3B8)

### Cores
- Tudo monocromatico em cinzas
- Links hover: color --text-main, 200ms ease

### Responsividade
- <= 768px: grid-template-columns: 1fr, text-align: center, gap: 16px, tudo empilhado

---

## Resumo dos Arquetipos

| Secao | Arquetipo | Constraints |
|-------|-----------|-------------|
| Header | Sticky Header | Glassmorphism, Fixed Element |
| Hero | Split Assimetrico | Headline >150px, Shadow Depth, Hover Lift |
| Integracoes | Balanced | Stagger, Hover Lift |
| Beneficios | Bento Box | Overlap Elements, Hover Lift, Gradiente Linear |
| Dashboard | Split Vertical | Counter Animation, Selective Color, Sticky Element |
| Como Funciona | Scroll Storytelling | Stagger, Diagonal Divider, Selective Color |
| Planos | Floating Cards | Hover Lift, Selective Color, Scale In |
| CTA Final | Isolated Element | Gradiente Radial, Breathe Loop |
| Rodape | Minimal | Monocromatico |
